"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminProperties() {
  const [properties, setProperties] = useState<any[]>([]);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/admin/properties"
      );

      const data = await response.json();

      setProperties(data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteProperty = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(
        `http://127.0.0.1:8000/admin/properties/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchProperties();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-10">

      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-5xl font-bold">
            🏠 Manage Properties
          </h1>

          <p className="text-slate-500 mt-2">
            Total Properties: {properties.length}
          </p>
        </div>

        <Link href="/admin/add-property">
          <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700">
            ➕ Add Property
          </button>
        </Link>
      </div>

      <div className="space-y-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white p-5 rounded-3xl shadow-lg flex gap-5 items-center"
          >
            <img
              src={
                property.image_url ||
                "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80"
              }
              alt={property.title}
              className="w-40 h-28 rounded-2xl object-cover"
            />

            <div className="flex-1">
              <h2 className="font-bold text-2xl">
                {property.title}
              </h2>

              <p className="text-slate-500">
                📍 {property.location}
              </p>

              <p className="font-semibold text-blue-600 mt-2">
                ₹{property.price?.toLocaleString()}
              </p>

              <p className="text-sm text-slate-500">
                {property.bedrooms} BHK • {property.area} Sq.Ft
              </p>
            </div>

           <div className="flex gap-3">

  <Link
  href={`/admin/edit-property/${property.id}`}
>
  <button
    className="bg-blue-600 text-white px-5 py-2 rounded-xl"
  >
    ✏️ Edit
  </button>
</Link>

  <button
    onClick={() => deleteProperty(property.id)}
    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
  >
    🗑️ Delete
  </button>

</div>
          </div>
        ))}
      </div>

    </div>
  );
}