from pydantic import BaseModel
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Optional
from app.database.dependency import get_db
from app.models.property import Property
from fastapi import Query
router = APIRouter(
    prefix="/admin/properties",
    tags=["Admin Properties"]
)




class PropertyCreate(BaseModel):
    title: Optional[str] = ""
    location: Optional[str] = ""
    price: Optional[int] = 0
    bedrooms: Optional[int] = 0
    bathrooms: Optional[int] = 0
    area: Optional[int] = 0
    description: Optional[str] = ""
    image_url: Optional[str] = ""
    building_status: Optional[str] = ""
    rate_persqft: Optional[int] = 0




@router.get("/")
def get_all_properties(
    page: int = Query(1),
    limit: int = Query(20),
    db: Session = Depends(get_db)
):

    skip = (page - 1) * limit

    return (
        db.query(Property)
        .offset(skip)
        .limit(limit)
        .all()
    )

    query = db.query(Property)

    if search:
        query = query.filter(
            Property.title.ilike(f"%{search}%")
        )

    skip = (page - 1) * limit

    return (
        query
        .offset(skip)
        .limit(limit)
        .all()
    )


@router.post("/")
def create_property(
    data: PropertyCreate,
    db: Session = Depends(get_db)
):

    property = Property(
        title=data.title,
        location=data.location,
        price=data.price,
        bedrooms=data.bedrooms,
        bathrooms=data.bathrooms,
        area=data.area,
        description=data.description,
        image_url=data.image_url,
        building_status=data.building_status,
        rate_persqft=data.rate_persqft
    )

    db.add(property)
    db.commit()
    db.refresh(property)

    return property


@router.put("/{property_id}")
def update_property(
    property_id: str,
    data: PropertyCreate,
    db: Session = Depends(get_db)
):

    print("\n========================")
    print("UPDATE REQUEST RECEIVED")
    print("Property ID:", property_id)
    print("New Title:", data.title)
    print("========================\n")

    property = (
        db.query(Property)
        .filter(Property.id == property_id)
        .first()
    )

    if not property:
        return {
            "message": "Property not found"
        }

    property.title = data.title
    property.location = data.location
    property.price = data.price
    property.bedrooms = data.bedrooms
    property.bathrooms = data.bathrooms
    property.area = data.area
    property.description = data.description
    property.image_url = data.image_url
    property.building_status = data.building_status
    property.rate_persqft = data.rate_persqft

    db.commit()
    db.refresh(property)

    print("\n========================")
    print("PROPERTY UPDATED")
    print("Saved Title:", property.title)
    print("========================\n")

    return property


@router.delete("/{property_id}")
def delete_property(
    property_id: str,
    db: Session = Depends(get_db)
):

    property = (
        db.query(Property)
        .filter(Property.id == property_id)
        .first()
    )

    if not property:
        return {
            "message": "Property not found"
        }

    db.delete(property)
    db.commit()

    return {
        "message": "Property deleted"
    }