import re


def is_booking_request(message):

    message = message.lower()

    keywords = [

        "book",

        "appointment",

        "site visit",

        "visit",

        "meeting"

    ]

    return any(word in message for word in keywords)


def extract_date(message):

    message = message.lower()

    if "today" in message:
        return "Today"

    if "tomorrow" in message:
        return "Tomorrow"

    match = re.search(r"\d{1,2}/\d{1,2}/\d{2,4}", message)

    if match:
        return match.group()

    return None


import re

def extract_time(message):

    message = message.lower()

    # Normalize speech recognition output
    message = (
        message
        .replace("a.m.", "am")
        .replace("p.m.", "pm")
        .replace("a.m", "am")
        .replace("p.m", "pm")
    )

    # HH:MM AM/PM
    match = re.search(
        r"(\d{1,2}:\d{2}\s?(?:am|pm))",
        message
    )

    if match:
        return match.group(1)

    # HH AM/PM
    match = re.search(
        r"(\d{1,2}\s?(?:am|pm))",
        message
    )

    if match:
        return match.group(1)

    # 24-hour format (e.g. 14:30)
    match = re.search(
        r"(\d{1,2}:\d{2})",
        message
    )

    if match:
        return match.group(1)

    return None