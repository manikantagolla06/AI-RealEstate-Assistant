import re

def extract_property_name(message: str):

    message = message.lower()

    patterns = [
        r"appointment for (.+?)(?: tomorrow| today| on | at |$)",
        r"book.*?for (.+?)(?: tomorrow| today| on | at |$)",
        r"visit (.+?)(?: tomorrow| today| on | at |$)",
        r"book (.+?)(?: tomorrow| today| on | at |$)",
        r"recommend (.+)",
        r"tell me about (.+)",
        r"show me (.+)",
        r"details of (.+)"
    ]

    for pattern in patterns:
        match = re.search(pattern, message)

        if match:
            property_name = match.group(1).strip()

            property_name = (
                property_name
                .replace("appointment", "")
                .replace("site visit", "")
                .replace("visit", "")
                .replace("property", "")
                .strip()
            )

            return property_name

    return None