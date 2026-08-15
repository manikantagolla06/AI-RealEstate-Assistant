from pydantic import BaseModel
from typing import Optional

class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    phone_number: str


class UserLogin(BaseModel):
    email: str
    password: str



class UserUpdate(BaseModel):
    name: str
    phone_number: str

    address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None
    occupation: Optional[str] = None