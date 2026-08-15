from sqlalchemy import Column, String, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from app.database.database import Base

import uuid


class UserPreference(Base):

    __tablename__ = "user_preferences"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    user_id = Column(
        UUID(as_uuid=True),
        ForeignKey("users.id")
    )

    preferred_location = Column(String)

    preferred_budget = Column(String)

    preferred_bhk = Column(String)

    property_type = Column(String)