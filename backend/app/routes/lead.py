from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependency import get_db
from app.models.lead import Lead
from app.schemas.lead_schema import LeadCreate

router = APIRouter()


# CREATE LEAD
@router.post("/leads")
def create_lead(
    lead: LeadCreate,
    db: Session = Depends(get_db)
):

    new_lead = Lead(
        name=lead.name,
        phone=lead.phone,
        location=lead.location,
        budget=lead.budget,
        bhk=lead.bhk,
        building_status=lead.building_status
    )

    db.add(new_lead)
    db.commit()
    db.refresh(new_lead)

    return {
        "message": "Lead Created Successfully",
        "id": str(new_lead.id)
    }


# GET ALL LEADS
@router.get("/leads")
def get_leads(
    db: Session = Depends(get_db)
):

    leads = db.query(Lead).all()

    return leads


# UPDATE LEAD STATUS
@router.put("/leads/{lead_id}")
def update_lead_status(
    lead_id: str,
    status: str,
    db: Session = Depends(get_db)
):

    lead = (
        db.query(Lead)
        .filter(Lead.id == lead_id)
        .first()
    )

    if not lead:
        return {
            "message": "Lead Not Found"
        }

    lead.status = status

    db.commit()

    return {
        "message": "Lead Updated Successfully"
    }
@router.delete("/leads/{lead_id}")
def delete_lead(
    lead_id: str,
    db: Session = Depends(get_db)
):

    lead = (
        db.query(Lead)
        .filter(Lead.id == lead_id)
        .first()
    )

    if not lead:
        return {
            "message": "Lead Not Found"
        }

    db.delete(lead)
    db.commit()

    return {
        "message": "Lead Deleted Successfully"
    }