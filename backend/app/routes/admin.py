from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependency import get_db
from app.models.user import User
from app.models.property import Property
from app.models.favorite import Favorite
from app.models.appointment import Appointment

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

@router.get("/dashboard")
def admin_dashboard(
    db: Session = Depends(get_db)
):

    total_users = db.query(User).count()

    total_properties = db.query(Property).count()

    total_favorites = db.query(Favorite).count()

    total_appointments = db.query(Appointment).count()

    return {
        "users": total_users,
        "properties": total_properties,
        "favorites": total_favorites,
        "appointments": total_appointments
    }