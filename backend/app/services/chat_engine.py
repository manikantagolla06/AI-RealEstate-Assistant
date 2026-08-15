from app.services.property_extractor import extract_property_name
from app.services.property_validator import find_property
from app.services.property_extractor import extract_property_name
from app.services.recommendation_engine import extract_requirements
from app.services.intent_classifier import detect_intent


def analyze_message(message: str):
    """
    Analyze the user's message and extract everything
    the AI needs before deciding what to do.
    """

    requirements = extract_requirements(message)

    intent = detect_intent(message)

    property_name = extract_property_name(message)

    return {
        "intent": intent,
        "requirements": requirements,
        "property_name": property_name
    }