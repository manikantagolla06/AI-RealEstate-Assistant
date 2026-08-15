def detect_intent(message: str):

    message = message.lower()

    # =========================
    # APPOINTMENT (CHECK FIRST)
    # =========================
    if any(keyword in message for keyword in [
        "book",
        "booking",
        "appointment",
        "visit",
        "site visit",
        "schedule",
        "meet",
        "inspection"
    ]):
        return "appointment"

    # =========================
    # PROPERTY SEARCH
    # =========================
    elif any(keyword in message for keyword in [
        "2 bhk",
        "3 bhk",
        "4 bhk",
        "budget",
        "under",
        "price",
        "cost",
        "apartment",
        "flat",
        "villa"
    ]):
        return "property"

    # =========================
    # RAG
    # =========================
    elif any(keyword in message for keyword in [
        "prestige",
        "high fields",
        "amenities",
        "clubhouse",
        "swimming pool",
        "gym",
        "location",
        "brochure",
        "floor plan",
        "master plan",
        "specifications"
    ]):
        return "rag"

    # =========================
    # GREETING
    # =========================
    elif any(keyword in message for keyword in [
        "hello",
        "hi",
        "hey",
        "good morning",
        "good evening"
    ]):
        return "greeting"

    return "general"