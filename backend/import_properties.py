import pandas as pd

from app.database.database import SessionLocal
from app.models.property import Property

db = SessionLocal()

df = pd.read_csv("Hyderbad_House_price.csv")

images = [
    "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
]

for index, row in df.iterrows():

    title = str(row["title"])
    location = str(row["location"])

    try:
        bedrooms = int(title.split()[0])
    except:
        bedrooms = 2

    bathrooms = bedrooms

    price = int(float(row["price(L)"]) * 100000)

    area = int(row["area_insqft"])

    building_status = str(row["building_status"])

    rate_persqft = int(row["rate_persqft"])

    description = (
        f"{title} located in {location}. "
        f"{building_status}. "
        f"Area: {area} sq.ft."
    )

    property_obj = Property(
        title=title,
        location=location,
        price=price,
        bedrooms=bedrooms,
        bathrooms=bathrooms,
        area=area,
        description=description,
        image_url=images[index % len(images)],
        building_status=building_status,
        rate_persqft=rate_persqft
    )

    db.add(property_obj)

db.commit()
db.close()

print("✅ 3660 Hyderabad Properties Imported Successfully!")