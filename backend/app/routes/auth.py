from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependency import get_db
from app.models.user import User
from app.schemas.user_schema import UserCreate, UserLogin
from app.utils.security import hash_password, verify_password
from app.utils.jwt_handler import create_access_token

router = APIRouter()


@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):

    new_user = User(
    name=user.name,
    email=user.email,
    password=hash_password(user.password),
    phone_number=user.phone_number,
    role="customer"
)

    db.add(new_user)
    db.commit()

    return {
        "message": "User Registered Successfully"
    }


@router.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    db_user = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if not db_user:
        return {
            "message": "User not found"
        }

    if not verify_password(
        user.password,
        db_user.password
    ):
        return {
            "message": "Invalid password"
        }

    token = create_access_token(
        {
            "email": db_user.email
        }
    )

    return {
    "message": "Login Successful",
    "access_token": token,
    "user": {
    "id": str(db_user.id),
    "name": db_user.name,
    "email": db_user.email,
    "phone_number": db_user.phone_number,
    "role": db_user.role
}
}