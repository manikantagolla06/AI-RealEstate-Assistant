from pydantic import BaseModel

class FavoriteCreate(BaseModel):
    user_id: str
    property_id: str