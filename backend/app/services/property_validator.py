from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.property import Property


def find_property(db: Session, property_name: str):

    property_name = (
    property_name
    .lower()
    .replace("highfields", "high fields")
    .replace("prestige high", "prestige high fields")
    .replace("prestige height", "prestige high fields")
    .replace("prestige her", "prestige high fields")
    .replace("  ", " ")
    .strip()
)

    properties = db.query(Property).all()

    for property in properties:

        title = (
            property.title
            .lower()
            .replace("  ", " ")
        )

        if property_name in title or title in property_name:
            return property

    return None