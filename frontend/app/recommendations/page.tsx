"use client";

import { useState } from "react";
import api from "../../services/api";

export default function RecommendationsPage() {
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [properties, setProperties] = useState<any[]>([]);

  const getRecommendations = async () => {
    try {
      const response = await api.get("/recommendations", {
        params: {
          budget,
          location,
          bedrooms,
        },
      });

      setProperties(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed To Fetch Recommendations");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        🤖 AI Property Recommendations
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="number"
            placeholder="Budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="number"
            placeholder="Bedrooms"
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className="border p-3 rounded"
          />
        </div>

        <button
          onClick={getRecommendations}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Get Recommendations
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-xl shadow-md p-5"
          >
            <h2 className="text-xl font-bold">
              {property.title}
            </h2>

            <p>📍 {property.location}</p>
            <p>💰 ₹{property.price}</p>
            <p>🛏️ {property.bedrooms}</p>
            <p>🚿 {property.bathrooms}</p>
            <p>📐 {property.area} sq.ft</p>
          </div>
        ))}
      </div>
    </div>
  );
}