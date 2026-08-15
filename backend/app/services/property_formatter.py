def format_properties(properties):

    if not properties:
        return "No properties found."

    result = ""

    for p in properties:

        result += f"""
Title: {p.title}

Location: {p.location}

Price: ₹{p.price:,}

Bedrooms: {p.bedrooms} BHK

Area: {p.area} sq.ft

Building Status: {p.building_status}

-------------------------
"""

    return result