from pydantic import BaseModel


class LeadCreate(BaseModel):
    name: str
    phone: str
    location: str
    budget: str
    bhk: str
    building_status: str