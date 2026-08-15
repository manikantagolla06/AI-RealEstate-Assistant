from fastapi import APIRouter, Depends
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv
from sqlalchemy.orm import Session
from app.rag.rag_chat import ask_rag
from app.services.property_formatter import format_properties
from app.database.dependency import get_db
from app.models.property import Property
from app.services.appointment_booking import book_appointment
from app.services.response_formatter import clean_for_voice
from app.services.property_extractor import extract_property_name
from app.services.property_validator import find_property
from app.services.intent_classifier import detect_intent
from app.services.sales_agent import SALES_AGENT_PROMPT
from app.models.user_preference import UserPreference
from app.services.recommendation_engine import (
    extract_requirements
)
from app.models.lead import Lead
from app.models.user import User
from app.services.conversation_manager import (
    save_conversation,
    get_recent_conversations
)
from typing import List, Optional
import os

load_dotenv()

router = APIRouter()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


class ChatRequest(BaseModel):
    user_id: str
    message: str
    history: Optional[List[dict]] = []


@router.post("/chat")
def chat(
    
    data: ChatRequest,
    db: Session = Depends(get_db)
):
    try:

        from app.services.chat_engine import analyze_message

        analysis = analyze_message(data.message)

        requirements = analysis["requirements"]

        intent = analysis["intent"]

        property_name = analysis["property_name"]
          
                # =========================
                # PROPERTY NAME EXTRACTION
                # =========================
        
        property_data = None

        if property_name:

            property_data = find_property(
        db,
        property_name
        )

        # If property exists in database, continue normally.
        # If not, don't return immediately because it might exist
        # in the RAG knowledge base (e.g. Prestige High Fields).
        print(f"Detected Intent: {intent}")

        # =========================
        # LOAD MEMORY
        # =========================

        recent_chats = get_recent_conversations(
            db,
            data.user_id
        )

        previous_conversations = ""

        for chat in reversed(recent_chats):
            previous_conversations += (
                f"User: {chat.message}\n"
                f"Assistant: {chat.response}\n\n"
            )

        # =========================
        # USER PREFERENCES
        # =========================

        preference = (
            db.query(UserPreference)
            .filter(
                UserPreference.user_id == data.user_id
            )
            .first()
        )

        if not preference:
            preference = UserPreference(
                user_id=data.user_id
            )

            db.add(preference)

        if requirements.get("location"):
            preference.preferred_location = (
                requirements["location"]
            )

        if requirements.get("budget"):
            preference.preferred_budget = str(
                requirements["budget"]
            )

        if requirements.get("bhk"):
            preference.preferred_bhk = str(
                requirements["bhk"]
            )

        db.commit()
        user = (
            db.query(User)
            .filter(User.id == data.user_id)
            .first()
        )

        existing_lead = (
            db.query(Lead)
            .filter(Lead.phone == user.phone_number)
            .first()
        )

        if (
            user
            and not existing_lead
            and (
                requirements.get("location")
                or requirements.get("budget")
                or requirements.get("bhk")
            )
        ):
            new_lead = Lead(
                name=user.name,
                phone=user.phone_number,
                location=preference.preferred_location,
                budget=preference.preferred_budget,
                bhk=preference.preferred_bhk,
                building_status=requirements.get("building_status"),
                status="New"
            )

            db.add(new_lead)
            db.commit()
        # =========================
        # PROPERTY SEARCH
        # =========================

        if intent == "property" and any(requirements.values()):

            query = db.query(Property)

            if requirements.get("location"):
                query = query.filter(
                    Property.location.ilike(
                        f"%{requirements['location']}%"
                    )
                )

            if requirements.get("bhk"):
                query = query.filter(
                    Property.bedrooms ==
                    requirements["bhk"]
                )

            if requirements.get("budget"):
                query = query.filter(
                    Property.price <=
                    requirements["budget"]
                )

            if requirements.get("building_status"):
                query = query.filter(
                    Property.building_status.ilike(
                        f"%{requirements['building_status']}%"
                    )
                )
            properties = query.all()

            scored_properties = []

            for property in properties:

                score = 0

                # Location
                if requirements.get("location"):
                    if requirements["location"].lower() in property.location.lower():
                        score += 50

                # Bedrooms
                if requirements.get("bhk"):
                    if property.bedrooms == requirements["bhk"]:
                        score += 30

                # Budget
                if requirements.get("budget"):

                    if property.price <= requirements["budget"]:
                        score += 20

                    else:

                        difference = property.price - requirements["budget"]

                        if difference <= 1000000:
                            score += 10

                # Building Status
                if requirements.get("building_status"):

                    if property.building_status.lower() == requirements["building_status"].lower():

                        score += 15

                scored_properties.append((score, property))


            # Sort once
            scored_properties.sort(
                key=lambda x: x[0],
                reverse=True
            )

            properties = [
                property
                for score, property in scored_properties[:5]
            ]

            if properties:

                formatted_properties = format_properties(properties)

                prompt = f"""
            Customer Preferences

            Location:
            {preference.preferred_location}

            Budget:
            {preference.preferred_budget}

            Bedrooms:
            {preference.preferred_bhk}

            Matching Properties

            {formatted_properties}

            Instructions

            Talk naturally.

            Don't describe every property.

            Reply in only 2-3 sentences.

            Say you found properties matching the user's needs.

            The frontend will display the property cards.
            """

                recommendation = client.chat.completions.create(
                    model="llama-3.3-70b-versatile",
                    messages=[
                        {
                            "role": "system",
                            "content": SALES_AGENT_PROMPT
                        },
                        {
                            "role": "user",
                            "content": prompt
                        }
                    ]
                )

                ai_response = recommendation.choices[0].message.content

                save_conversation(
                    db,
                    data.user_id,
                    data.message,
                    ai_response
                )

                voice_response = clean_for_voice(ai_response)

                return {
                    "response": voice_response,
                    "recommendations": [
                        {
                            "id": str(property.id),
                            "title": property.title,
                            "location": property.location,
                            "price": property.price,
                            "bedrooms": property.bedrooms,
                            "area": property.area,
                            "image_url": property.image_url
                        }
                        for property in properties
                    ]
                }
            
        # =========================
        # PROPERTY DETAILS + IMAGES
        # =========================

        if property_data:

            ai_response = (
                f"{property_data.title} is a premium property located in "
                f"{property_data.location}. "
                f"It offers {property_data.bedrooms} BHK homes priced from "
                f"₹{property_data.price:,}. "
                f"Would you like to schedule a site visit?"
            )

            save_conversation(
                db,
                data.user_id,
                data.message,
                ai_response
            )

            return {
                "response": clean_for_voice(ai_response),
                "property": {
                    "id": str(property_data.id),
                    "title": property_data.title,
                    "location": property_data.location,
                    "price": property_data.price,
                    "bedrooms": property_data.bedrooms,
                    "area": property_data.area,
                    "image_url": property_data.image_url
                }
            }
        # =========================
        # MEMORY CONTEXT
        # =========================

        memory_context = f"""
Customer Profile

Preferred Location:
{preference.preferred_location or "Not Specified"}

Preferred Budget:
{preference.preferred_budget or "Not Specified"}

Preferred BHK:
{preference.preferred_bhk or "Not Specified"}

Conversation History:

{previous_conversations}

Instructions:

Use the customer's previous preferences naturally.

Do NOT ask again for information that is already known.

If enough information is available, directly recommend suitable properties.

If information is missing, politely ask only for the missing details.

Always behave like a professional real estate consultant.
"""

        conversation = memory_context

        for msg in data.history:
            conversation += (
                f"{msg['role']}: "
                f"{msg['content']}\n"
            )

        conversation += (
            f"user: {data.message}"
        )
        # =========================
        # APPOINTMENT BOOKING
        # =========================

        if intent == "appointment":

            booking = book_appointment(
                db,
                data.user_id,
                data.message
            )

            save_conversation(
                db,
                data.user_id,
                data.message,
                booking["message"]
            )

            return {
                "response": clean_for_voice(
                    booking["message"]
                )
            }
        # =========================
        # RAG KNOWLEDGE SEARCH
        # =========================

        if intent == "rag":

            rag_answer = ask_rag(data.message)

            if rag_answer and rag_answer.strip() != "NOT_FOUND":

                save_conversation(
                db,
                data.user_id,
                data.message,
                rag_answer
                )

                voice_response = clean_for_voice(rag_answer)

                return {
                    "response": voice_response
                }
 
        # =========================
        # GROQ CHAT
        # =========================
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
    "role": "system",
    "content": SALES_AGENT_PROMPT
},
                {
                    "role": "user",
                    "content": conversation
                }
            ]
        )

        ai_response = (
            response.choices[0]
            .message
            .content
        )

        save_conversation(
            db,
            data.user_id,
            data.message,
            ai_response
        )

        voice_response = clean_for_voice(ai_response)

        return {
            "response": voice_response
        }

    except Exception as e:

        print("Groq Error:", e)

        return {
            "response": f"Error: {str(e)}"
        }