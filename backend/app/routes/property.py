from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependency import get_db
from app.models.property import Property
from app.schemas.property_schema import PropertyCreate

router = APIRouter()


# CREATE PROPERTY
@router.post("/properties")
def create_property(
    property_data: PropertyCreate,
    db: Session = Depends(get_db)
):
    new_property = Property(
        title=property_data.title,
        location=property_data.location,
        price=property_data.price,
        bedrooms=property_data.bedrooms,
        bathrooms=property_data.bathrooms,
        area=property_data.area,
        description=property_data.description,

        image_url=property_data.image_url,
        building_status=property_data.building_status,
        rate_persqft=property_data.rate_persqft
    )

    db.add(new_property)
    db.commit()
    db.refresh(new_property)

    return {
        "message": "Property Added Successfully",
        "property_id": str(new_property.id)
    }


# GET ALL PROPERTIES
@router.get("/properties")
def get_properties(
    db: Session = Depends(get_db)
):
    properties = db.query(Property).all()

    return properties


# GET SINGLE PROPERTY
@router.get("/properties/{property_id}")
def get_property(
    property_id: str,
    db: Session = Depends(get_db)
):
    db_property = (
        db.query(Property)
        .filter(Property.id == property_id)
        .first()
    )

    if not db_property:
        return {
            "message": "Property not found"
        }

    return db_property


# UPDATE PROPERTY
@router.put("/properties/{property_id}")
def update_property(
    property_id: str,
    property_data: PropertyCreate,
    db: Session = Depends(get_db)
):
    db_property = (
        db.query(Property)
        .filter(Property.id == property_id)
        .first()
    )

    if not db_property:
        return {
            "message": "Property not found"
        }

    db_property.title = property_data.title
    db_property.location = property_data.location
    db_property.price = property_data.price
    db_property.bedrooms = property_data.bedrooms
    db_property.bathrooms = property_data.bathrooms
    db_property.area = property_data.area
    db_property.description = property_data.description

    db_property.image_url = property_data.image_url
    db_property.building_status = property_data.building_status
    db_property.rate_persqft = property_data.rate_persqft

    db.commit()
    db.refresh(db_property)

    return {
        "message": "Property Updated Successfully"
    }


# DELETE PROPERTY
@router.delete("/properties/{property_id}")
def delete_property(
    property_id: str,
    db: Session = Depends(get_db)
):
    db_property = (
        db.query(Property)
        .filter(Property.id == property_id)
        .first()
    )

    if not db_property:
        return {
            "message": "Property not found"
        }

    db.delete(db_property)
    db.commit()

    return {
        "message": "Property Deleted Successfully"
    }