from app.services.aria_ai_engine import generate_response


def generate_voice_response(user_message: str):
    return generate_response(user_message)