from sqlalchemy import Column, String
from sqlalchemy.dialects.postgresql import UUID
from app.database.database import Base
import uuid

class User(Base):

    __tablename__ = "users"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    name = Column(String)

    email = Column(
        String,
        unique=True
    )

    password = Column(String)

    phone_number = Column(String)

    address = Column(String, nullable=True)

    city = Column(String, nullable=True)

    state = Column(String, nullable=True)

    pincode = Column(String, nullable=True)

    occupation = Column(String, nullable=True)

    role = Column(
        String,
        default="user"
    )