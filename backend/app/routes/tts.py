from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import requests
import os
from io import BytesIO
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

VOICE_ID = "C2S5J6WvmHnrQWjUu6Rg"

API_KEY = os.getenv("ELEVENLABS_API_KEY")


class TTSRequest(BaseModel):
    text: str


@router.post("/tts")
def tts(data: TTSRequest):

    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

    headers = {
        "xi-api-key": API_KEY,
        "Content-Type": "application/json",
    }

    body = {
        "text": data.text,
        "model_id": "eleven_multilingual_v2"
    }

    response = requests.post(
        url,
        json=body,
        headers=headers,
    )

    return StreamingResponse(
        BytesIO(response.content),
        media_type="audio/mpeg",
    )