from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependency import get_db
from app.models.favorite import Favorite
from app.schemas.favorite_schema import FavoriteCreate
from app.models.property import Property
router = APIRouter()


@router.post("/favorites")
def create_favorite(
    favorite: FavoriteCreate,
    db: Session = Depends(get_db)
):

    new_favorite = Favorite(
        user_id=favorite.user_id,
        property_id=favorite.property_id
    )

    db.add(new_favorite)
    db.commit()

    return {
        "message": "Property Added To Favorites"
    }


@router.get("/favorites/{user_id}")
def get_favorites(
    user_id: str,
    db: Session = Depends(get_db)
):

    favorites = (
        db.query(Favorite, Property)
        .join(
            Property,
            Favorite.property_id == Property.id
        )
        .filter(
            Favorite.user_id == user_id
        )
        .all()
    )

    result = []

    for favorite, property in favorites:

        result.append({

            "favorite_id": str(favorite.id),

            "property_id": str(property.id),

            "title": property.title,

            "location": property.location,

            "price": property.price,

            "bedrooms": property.bedrooms,

            "area": property.area,

            "image_url": property.image_url

        })

    return result

@router.delete("/favorites/{favorite_id}")
def delete_favorite(
    favorite_id: str,
    db: Session = Depends(get_db)
):

    favorite = (
        db.query(Favorite)
        .filter(Favorite.id == favorite_id)
        .first()
    )

    if not favorite:
        return {
            "message": "Favorite Not Found"
        }

    db.delete(favorite)
    db.commit()

    return {
        "message": "Favorite Deleted"
    }