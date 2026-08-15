from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependency import get_db
from app.models.property import Property

router = APIRouter()


@router.get("/recommendations")
def get_recommendations(
    budget: int,
    location: str,
    bedrooms: int,
    db: Session = Depends(get_db)
):

    properties = (
        db.query(Property)
        .filter(Property.price <= budget)
        .filter(Property.location.ilike(f"%{location}%"))
        .filter(Property.bedrooms >= bedrooms)
        .all()
    )

    return properties