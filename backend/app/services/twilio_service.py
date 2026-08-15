import os
from pathlib import Path

from dotenv import load_dotenv
from twilio.rest import Client

# Load backend/.env explicitly
BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env")

account_sid = os.getenv("TWILIO_ACCOUNT_SID")
auth_token = os.getenv("TWILIO_AUTH_TOKEN")
twilio_number = os.getenv("TWILIO_PHONE_NUMBER")

print("SID:", account_sid)
print("PHONE:", twilio_number)

client = Client(account_sid, auth_token)


def make_call(to_number: str):
    call = client.calls.create(
        to=to_number,
        from_=twilio_number,
        url="https://gaffe-submarine-protector.ngrok-free.dev/voice",
    )
    return call.sid
def make_confirmation_call(
    to_number: str,
    appointment_id: str
):
    call = client.calls.create(
        to=to_number,
        from_=twilio_number,
        url=f"https://gaffe-submarine-protector.ngrok-free.dev/confirmation/{appointment_id}"
    )

    return call.sid