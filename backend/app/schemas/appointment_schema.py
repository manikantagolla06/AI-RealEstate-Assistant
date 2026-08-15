from pydantic import BaseModel
from datetime import datetime

class AppointmentCreate(BaseModel):
    user_id: str
    property_id: str
    visit_date: datetime
    visit_time: str