"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import UserSidebar from "@/components/UserSidebar";

export default function PropertiesPage() {
  const [properties, setProperties] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [bhk, setBhk] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/properties");
      const data = await response.json();
      setProperties(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex">
      <UserSidebar />

      <div className="flex-1 bg-slate-100 min-h-screen p-10">

        <h1 className="text-5xl font-bold mb-8">
          🏡 Find Your Dream Home
        Search over 100+ verified properties with AI-powered recommendations.
        </h1>

        {/* Filters */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-10">

          <div className="grid md:grid-cols-4 gap-4">

            <input
              type="text"
              placeholder="🔍 Search Property"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-xl p-3"
            />

            <input
              type="text"
              placeholder="📍 Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              placeholder="🏠 BHK"
              value={bhk}
              onChange={(e) => setBhk(e.target.value)}
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              placeholder="💰 Max Budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="border rounded-xl p-3"
            />
            <button className="bg-purple-600 text-white px-6 rounded-xl">
              🎤 Voice Search
            </button>
          </div>

        </div>

        {/* Property Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {properties
            .filter((property) => {

              const matchesSearch =
                property.title
                  ?.toLowerCase()
                  .includes(search.toLowerCase());

              const matchesLocation =
                location === "" ||
                property.location
                  ?.toLowerCase()
                  .includes(location.toLowerCase());

              const matchesBhk =
                bhk === "" ||
                property.bedrooms === Number(bhk);

              const matchesBudget =
                budget === "" ||
                property.price <= Number(budget);

              return (
                matchesSearch &&
                matchesLocation &&
                matchesBhk &&
                matchesBudget
              );

            })
            .map((property) => (

              <div
                key={property.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >

                <img
                  src={
                    property.image_url ||
                    "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80"
                  }
                  className="w-full h-56 object-cover"
                  alt={property.title}
                />

                <div className="p-6">

                  <h2 className="text-2xl font-bold">
                    {property.title}
                  </h2>

                  <p className="text-slate-500 mt-2">
                    📍 {property.location}
                  </p>

                  <p className="text-blue-600 font-bold text-xl mt-3">
                    ₹{property.price?.toLocaleString()}
                  </p>

                  <p className="mt-2 text-slate-500">
                    🏠 {property.bedrooms} BHK • 📐 {property.area} Sq.ft
                  </p>

                  <div className="flex gap-3 mt-6">

                    <button
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl"
                    >
                      ❤️ Favorite
                    </button>
                    
                    <Link
                      href={`/properties/${property.id}`}
                      className="flex-1"
                    >
                      <button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
                      >
                        👁 View Details
                      </button>
                    </Link>

                  </div>

                </div>

              </div>

            ))}

        </div>

      </div>
    </div>
  );
}