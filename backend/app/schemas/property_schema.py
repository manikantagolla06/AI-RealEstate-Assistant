from pydantic import BaseModel


class PropertyCreate(BaseModel):
    title: str
    location: str
    price: int
    bedrooms: int
    bathrooms: int
    area: int
    description: str

    image_url: str

    building_status: str

    rate_persqft: int