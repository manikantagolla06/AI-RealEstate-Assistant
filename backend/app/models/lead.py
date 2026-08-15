from sqlalchemy import Column, String, DateTime
from sqlalchemy.dialects.postgresql import UUID
from app.database.database import Base

import uuid
from datetime import datetime


class Lead(Base):

    __tablename__ = "leads"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    name = Column(String)

    phone = Column(String)

    location = Column(String)

    budget = Column(String)

    bhk = Column(String)

    building_status = Column(String)

    status = Column(
        String,
        default="New"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )