import re

LOCATIONS = [
    "kokapet",
    "gachibowli",
    "bachupally",
    "miyapur",
    "narsingi",
    "manikonda",
    "pocharam",
    "dundigal",
    "dilsukh nagar",
    "dilsukhnagar",
    "kushaiguda",
    "ecil",
    "uppal",
    "nagole",
    "lb nagar",
    "kapra",
    "malkajgiri",
    "hitech city",
    "madhapur",
    "kondapur",
    "kompally",
    "tellapur",
    "kollur",
    "raidurgam",
    "financial district",
    "nanakramguda",
    "beeramguda",
    "ameerpet",
    "kukatpally",
    "hafeezpet",
    "chandanagar",
    "lingampally",
    "patancheru",
    "shamshabad",
    "adibatla",
    "hayathnagar",
    "meerpet",
    "boduppal",
    "peerzadiguda",
    "tarnaka",
    "habsiguda",
    "malakpet",
    "amberpet",
    "banjara hills",
    "jubilee hills"
]


def extract_requirements(message: str):

    original_message = message

    normalized_message = (
        message.lower()
        .replace(" ", "")
        .replace("-", "")
    )

    result = {
        "location": None,
        "bhk": None,
        "budget": None,
        "area": None,
        "building_status": None
    }

    # -----------------------
    # LOCATION
    # -----------------------

    for location in LOCATIONS:

        normalized_location = (
            location.lower()
            .replace(" ", "")
            .replace("-", "")
        )

        if normalized_location in normalized_message:
            result["location"] = location
            break

    # -----------------------
    # BHK
    # -----------------------

    bhk_match = re.search(
        r"(\d)\s*bhk",
        original_message.lower()
    )

    if bhk_match:
        result["bhk"] = int(bhk_match.group(1))

    # -----------------------
    # Budget
    # -----------------------

    crore_match = re.search(
        r"under\s*(\d+(\.\d+)?)\s*crore",
        original_message.lower()
    )

    if crore_match:
        result["budget"] = float(crore_match.group(1)) * 10000000

    lakh_match = re.search(
        r"under\s*(\d+)\s*lakh",
        original_message.lower()
    )

    if lakh_match:
        result["budget"] = int(lakh_match.group(1)) * 100000

    # -----------------------
    # Area
    # -----------------------

    area_match = re.search(
        r"above\s*(\d+)\s*(sqft|sq ft|sq)",
        original_message.lower()
    )

    if area_match:
        result["area"] = int(area_match.group(1))

    # -----------------------
    # Building Status
    # -----------------------

    if "ready to move" in original_message.lower():
        result["building_status"] = "Ready To Move"

    elif "under construction" in original_message.lower():
        result["building_status"] = "Under Construction"

    print("Extracted Requirements:", result)

    return result