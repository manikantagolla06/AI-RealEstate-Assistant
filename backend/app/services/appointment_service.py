from sqlalchemy.orm import Session
from app.models.appointment import Appointment


def create_appointment(
    db: Session,
    user_id,
    property_id,
    visit_date,
    visit_time,
):
    appointment = Appointment(
        user_id=user_id,
        property_id=property_id,
        visit_date=visit_date,
        visit_time=visit_time,
        status="Pending"
    )

    db.add(appointment)
    db.commit()
    db.refresh(appointment)

    return appointment