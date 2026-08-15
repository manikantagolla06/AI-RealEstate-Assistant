from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()

# Import all models
from app.models.user import User
from app.models.property import Property
from app.models.appointment import Appointment
from app.models.favorite import Favorite
from app.models.user_preference import UserPreference
from app.models.lead import Lead
from app.models.conversation import Conversation
# Create all tables
Base.metadata.create_all(bind=engine)