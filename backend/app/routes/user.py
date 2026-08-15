from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependency import get_db
from app.models.user import User
from app.schemas.user_schema import UserUpdate

router = APIRouter()


@router.get("/users/{user_id}")
def get_user(user_id: str, db: Session = Depends(get_db)):

    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    return {
        "id": str(user.id),
        "name": user.name,
        "email": user.email,
        "phone_number": user.phone_number,
        "address": user.address,
        "city": user.city,
        "state": user.state,
        "pincode": user.pincode,
        "occupation": user.occupation,
        "role": user.role,
    }


@router.put("/users/{user_id}")
def update_user(
    user_id: str,
    data: UserUpdate,
    db: Session = Depends(get_db),
):

    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    user.name = data.name
    user.phone_number = data.phone_number
    user.address = data.address
    user.city = data.city
    user.state = data.state
    user.pincode = data.pincode
    user.occupation = data.occupation

    db.commit()

    return {
        "message": "Profile Updated Successfully"
    }