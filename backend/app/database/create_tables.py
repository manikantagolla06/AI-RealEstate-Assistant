from app.database.database import Base, engine
from app.models.appointment import Appointment
from app.models.user import User
from app.models.property import Property

Base.metadata.create_all(bind=engine)

print("Tables Created Successfully")