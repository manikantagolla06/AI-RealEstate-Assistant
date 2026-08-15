from datetime import datetime

from app.models.property import Property
from app.models.appointment import Appointment
from app.services.appointment_extractor import extract_appointment
from app.services.property_validator import find_property
from app.services.twilio_service import make_confirmation_call
from app.models.user import User
from app.services.conversation_manager import get_recent_conversations

print("🔥 BOOK APPOINTMENT FUNCTION CALLED")
def book_appointment(db, user_id, message):

    try:

      
        recent_chats = get_recent_conversations(
            db,
            user_id
        )

        history = ""

        for chat in reversed(recent_chats):
            history += (
                f"User: {chat.message}\n"
                f"Assistant: {chat.response}\n"
            )

        details = extract_appointment(
            message,
            history
        )

        print(details)

        property_name = details.get("property")
        visit_date = details.get("date")
        visit_time = details.get("time")

        print("Property =", property_name)
        print("Date =", visit_date)
        print("Time =", visit_time)
        if not property_name:
            return {
                "success": False,
                "message": "Which property would you like to visit?"
            }

        property_data = find_property(
            db,
            property_name
        )

        if not property_data:
            return {
                "success": False,
                "message": f"I couldn't find {property_name}."
            }

        if not visit_date:
            return {
                "success": False,
                "message": "What date would you like to visit?"
            }

        if not visit_time:
            return {
                "success": False,
                "message": "What time would you like to visit?"
            }

        appointment = Appointment(
            user_id=user_id,
            property_id=property_data.id,
            visit_date=datetime.fromisoformat(visit_date),
            visit_time=visit_time,
            status="Pending"
        )
        print("🔥 BOOK APPOINTMENT FUNCTION CALLED")
        db.add(appointment)
        db.commit()
        db.refresh(appointment)

        # Fetch the logged in user
        user = (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )

        # Automatically call the user
        if user and user.phone_number:
            try:
                make_confirmation_call(
                    user.phone_number,
                    str(appointment.id)
                )
                print("📞 Confirmation call initiated")
            except Exception as e:
                print("Twilio Error:", e)

        return {
            "success": True,
            "message":
                f"Perfect! Your visit to "
                f"{property_data.title} "
                f"has been booked for "
                f"{visit_date} at {visit_time}."
        }

    except Exception as e:
        import traceback

        print("❌ BOOKING ERROR")
        traceback.print_exc()

        return {
            "success": False,
            "message": str(e)
        }