from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.property import Property
from app.database.dependency import get_db

from app.models.user import User
from app.models.property import Property
from app.models.favorite import Favorite
from app.models.appointment import Appointment

router = APIRouter(
    prefix="/admin",
    tags=["Admin Dashboard"]
)
@router.get("/location-stats")
def location_stats(
    db: Session = Depends(get_db)
):

    locations = (
        db.query(
            Property.location,
            func.count(Property.id)
        )
        .group_by(Property.location)
        .all()
    )

    return [
        {
            "location": row[0],
            "count": row[1]
        }
        for row in locations
    ]
@router.get("/dashboard")
def dashboard_stats(
    db: Session = Depends(get_db)
):

    total_users = db.query(User).count()

    total_properties = db.query(Property).count()

    total_favorites = db.query(Favorite).count()

    total_appointments = db.query(Appointment).count()
    recent_users = (
    db.query(User)
    .order_by(User.id.desc())
    .limit(5)
    .all()
)   
    recent_appointments = (
    db.query(Appointment, User, Property)
    .join(User, Appointment.user_id == User.id)
    .join(Property, Appointment.property_id == Property.id)
    .order_by(Appointment.created_at.desc())
    .limit(5)
    .all()
)
    recent_properties = (
    db.query(Property)
    .order_by(Property.id.desc())
    .limit(5)
    .all()
)
    return {
    "users": total_users,
    "properties": total_properties,
    "favorites": total_favorites,
    "appointments": total_appointments,

    "recent_users": [
        {
            "name": user.name,
            "email": user.email,
            "phone": user.phone_number
        }
        for user in recent_users
    ],

    "recent_appointments": [
        {
            "user": user.name,
            "property": property.title,
            "date": appointment.visit_date,
            "status": appointment.status
        }
        for appointment, user, property in recent_appointments
    ],

    "recent_properties": [
        {
            "title": property.title,
            "location": property.location,
            "price": property.price,
            "image": property.image_url
        }
        for property in recent_properties
    ]
}
@router.get("/appointment-trends")
def appointment_trends(
    db: Session = Depends(get_db)
):

    trends = (
        db.query(
            func.date(Appointment.created_at),
            func.count(Appointment.id)
        )
        .group_by(
            func.date(Appointment.created_at)
        )
        .order_by(
            func.date(Appointment.created_at)
        )
        .all()
    )

    return [
        {
            "date": str(row[0]),
            "count": row[1]
        }
        for row in trends
    ]
