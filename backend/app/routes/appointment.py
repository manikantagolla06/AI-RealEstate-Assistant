from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependency import get_db
from app.models.appointment import Appointment
from app.schemas.appointment_schema import AppointmentCreate
from app.models.property import Property
router = APIRouter()


@router.post("/appointments")
def create_appointment(
    appointment: AppointmentCreate,
    db: Session = Depends(get_db)
):

    new_appointment = Appointment(
    user_id=appointment.user_id,
    property_id=appointment.property_id,
    visit_date=appointment.visit_date,
    visit_time=appointment.visit_time,
    status="Pending"
)

    db.add(new_appointment)
    db.commit()

    return {
        "message": "Appointment Booked"
    }


@router.get("/appointments/{user_id}")
def get_appointments(
    user_id: str,
    db: Session = Depends(get_db)
):

    appointments = (
        db.query(Appointment, Property)
        .join(
            Property,
            Appointment.property_id == Property.id
        )
        .filter(
            Appointment.user_id == user_id
        )
        .all()
    )

    result = []

    for appointment, property in appointments:

        result.append({

            "appointment_id": str(appointment.id),

            "property_id": str(property.id),

            "title": property.title,

            "location": property.location,

            "price": property.price,

            "bedrooms": property.bedrooms,

            "area": property.area,

            "image_url": property.image_url,

            "visit_date": appointment.visit_date,

            "visit_time": appointment.visit_time,

            "status": appointment.status

        })

    return result
@router.put("/appointments/cancel/{appointment_id}")
def cancel_appointment(
    appointment_id: str,
    db: Session = Depends(get_db)
):
    appointment = (
        db.query(Appointment)
        .filter(Appointment.id == appointment_id)
        .first()
    )

    if not appointment:
        return {
            "message": "Appointment not found"
        }

    appointment.status = "Cancelled"

    db.commit()

    return {
        "message": "Appointment Cancelled"
    }