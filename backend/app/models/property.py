from sqlalchemy import Column, String, Integer
from sqlalchemy.dialects.postgresql import UUID
from app.database.database import Base
import uuid


class Property(Base):

    __tablename__ = "properties"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    title = Column(String)

    location = Column(String)

    price = Column(Integer)

    bedrooms = Column(Integer)

    bathrooms = Column(Integer)

    area = Column(Integer)

    description = Column(String)

    image_url = Column(String)

    building_status = Column(String)

    rate_persqft = Column(Integer)