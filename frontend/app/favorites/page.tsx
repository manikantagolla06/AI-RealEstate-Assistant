"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const userId = localStorage.getItem("user_id");

const response = await api.get(
  `/favorites/${userId}`
);
      setFavorites(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        ❤️ Favorite Properties
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((favorite) => (

  <div
    key={favorite.favorite_id}
    className="bg-white rounded-3xl shadow-lg overflow-hidden"
  >

    <img
      src={
        favorite.image_url ||
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80"
      }
      className="w-full h-56 object-cover"
    />

    <div className="p-5">

      <h2 className="text-2xl font-bold">
        {favorite.title}
      </h2>

      <p className="text-slate-500 mt-2">
        📍 {favorite.location}
      </p>

      <p className="text-blue-600 font-bold mt-3">
        ₹{favorite.price?.toLocaleString()}
      </p>

      <p className="text-slate-500 mt-2">
        {favorite.bedrooms} BHK • {favorite.area} Sq.ft
      </p>

      <button
        className="w-full mt-5 bg-red-500 text-white py-3 rounded-xl"
      >
        ❤️ Remove Favorite
      </button>

    </div>

  </div>

))}
      </div>
    </div>
  );
}