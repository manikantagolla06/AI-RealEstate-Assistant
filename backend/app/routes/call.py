from fastapi import APIRouter
from pydantic import BaseModel
from fastapi import Form
from fastapi.responses import Response
from twilio.twiml.voice_response import VoiceResponse, Gather
from app.models.user import User
from app.models.property import Property
from app.services.ai_chat_service import generate_voice_response
from app.services.twilio_service import make_call
from app.database.database import SessionLocal
from app.models.appointment import Appointment
router = APIRouter()


class CallRequest(BaseModel):
    phone_number: str


@router.post("/call")
def call_user(request: CallRequest):

    sid = make_call(request.phone_number)

    return {
        "message": "Calling user...",
        "call_sid": sid
    }
@router.post("/voice")
def voice():

    response = VoiceResponse()

    gather = Gather(
        input="speech",
        action="/process-speech",
        method="POST",
        speech_timeout="auto"
    )

    gather.say(
        "Hello! I am Aria, your AI Real Estate Assistant. How can I help you today?"
    )

    response.append(gather)

    return Response(
        content=str(response),
        media_type="application/xml"
    )
@router.api_route(
    "/confirmation/{appointment_id}",
    methods=["GET", "POST"]
)
def confirmation_call(appointment_id: str):

    db = SessionLocal()

    appointment = (
        db.query(Appointment)
        .filter(Appointment.id == appointment_id)
        .first()
    )

    if not appointment:
        response = VoiceResponse()
        response.say("Appointment not found.")
        return Response(
            content=str(response),
            media_type="application/xml"
        )

    user = (
        db.query(User)
        .filter(User.id == appointment.user_id)
        .first()
    )

    property = (
        db.query(Property)
        .filter(Property.id == appointment.property_id)
        .first()
    )

    response = VoiceResponse()

    response.say(
        f"""
Hello {user.name}.

This is Aria from AI Real Estate.

Your appointment for
{property.title}

has been confirmed.

Your visit is scheduled on

{appointment.visit_date}

at

{appointment.visit_time}.

We look forward to meeting you.

Thank you and have a wonderful day.
"""
    )

    return Response(
        content=str(response),
        media_type="application/xml"
    )
@router.post("/process-speech")
def process_speech(
    SpeechResult: str = Form(...)
):

    ai_reply = generate_voice_response(SpeechResult)

    response = VoiceResponse()

    gather = Gather(
        input="speech",
        action="/process-speech",
        method="POST",
        speech_timeout="auto"
    )

    gather.say(ai_reply)

    response.append(gather)

    return Response(
        content=str(response),
        media_type="application/xml"
    )