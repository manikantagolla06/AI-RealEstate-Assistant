from sqlalchemy.orm import Session

from app.models.user_preference import UserPreference


def save_preferences(
    db: Session,
    user_id,
    location=None,
    budget=None,
    bhk=None,
    property_type=None
):

    preference = (
        db.query(UserPreference)
        .filter(
            UserPreference.user_id == user_id
        )
        .first()
    )

    if not preference:

        preference = UserPreference(
            user_id=user_id
        )

        db.add(preference)

    if location:
        preference.preferred_location = location

    if budget:
        preference.preferred_budget = budget

    if bhk:
        preference.preferred_bhk = bhk

    if property_type:
        preference.property_type = property_type

    db.commit()

    return preference