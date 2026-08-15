"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../services/api";
import Link from "next/dist/client/link";
import { startAICall } from "@/services/callService";
export default function PropertyDetailsPage() {
  const params = useParams();

  const [property, setProperty] = useState<any>(null);
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (params.id) {
      fetchProperty();
    }
  }, [params.id]);

  const fetchProperty = async () => {
    try {
      const response = await api.get(
        `/properties/${params.id}`
      );

      setProperty(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleBooking = async () => {
    try {
      await api.post("/appointments",{

user_id: localStorage.getItem("user_id"),

property_id:property.id,

visit_date:visitDate,

visit_time:visitTime

});

      setMessage("✅ ✅ Visit Scheduled!📞 Aria will call you shortly to confirm your appointment.");
       Date: {visitDate} Time: {visitTime}
    } catch (error) {
      console.error(error);
      setMessage("Booking Failed ❌");
    }
  };
  const handleAICall = async () => {
  const result = await startAICall();

  if (result) {
    alert("📞 Aria is calling you...");
  }
};
  const handleFavorite = async () => {
    try {
      await api.post("/favorites", {
       user_id: localStorage.getItem("user_id"),
        property_id: property.id,
      });

      alert("❤️ Added To Favorites");
    } catch (error) {
      console.error(error);
      alert("Failed To Add Favorite");
    }
  };

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">

<div className="text-center">

<div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

<p className="mt-6 text-xl font-semibold">
Loading Property...
</p>

</div>

</div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      {/* Hero Section */}
      
<div className="rounded-3xl overflow-hidden shadow-xl mb-10 relative">
  <img
    src={
      property.image_url ||
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80"
    }
    alt={property.title}
    className="w-full h-[450px] object-cover"
  />

  <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8">
    <h1 className="text-5xl font-bold text-white">
      {property.title}
    </h1>

    <p className="text-xl text-white mt-2">
      📍 {property.location}
    </p>
<div className="flex items-center gap-4 mt-4">

<div className="bg-yellow-400 text-black px-4 py-2 rounded-full font-bold">

⭐ 4.8

</div>

<div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white">

1,240 Reviews

</div>

</div>
    <div className="mt-4">
      <span className="bg-green-500 text-white px-4 py-2 rounded-full">
        🏗️ {property.building_status || "Ready To Move"}
      </span>
    </div>
  </div>
</div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Section */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6">
            Property Details
          </h2>
<div className="mt-10 bg-slate-100 rounded-3xl p-6">

<h2 className="text-2xl font-bold">

📍 Prime Location

</h2>

<p className="mt-3">

{property.location}

</p>

<div className="grid grid-cols-2 gap-4 mt-6">

<div>🏫 Schools Nearby</div>

<div>🏥 Hospitals Nearby</div>

<div>🚇 Metro Station</div>

<div>🛒 Shopping Mall</div>

</div>

</div>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-slate-100 rounded-2xl p-5 text-center">
              <div className="text-3xl mb-2">🛏️</div>
              <p className="font-bold">
                {property.bedrooms}
              </p>
              <p className="text-slate-500">
                Bedrooms
              </p>
            </div>

            <div className="bg-slate-100 rounded-2xl p-5 text-center">
              <div className="text-3xl mb-2">🚿</div>
              <p className="font-bold">
                {property.bathrooms}
              </p>
              <p className="text-slate-500">
                Bathrooms
              </p>
            </div>

            <div className="bg-slate-100 rounded-2xl p-5 text-center">
              <div className="text-3xl mb-2">📐</div>
              <p className="font-bold">
                {property.area}
              </p>
              <p className="text-slate-500">
                sq.ft
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-4">
  Description
</h3>
<div className="mt-10">

<h2 className="text-2xl font-bold mb-6">

Amenities

</h2>
<div className="mt-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">

<h2 className="text-3xl font-bold">

🤖 Aria AI Summary

</h2>

<p className="mt-4 leading-8">

This property is ideal for families looking for a premium lifestyle with excellent connectivity, spacious interiors and long-term investment potential.

</p>

</div>


</div>
<p className="text-slate-600 leading-relaxed">
  {property.description}
</p>

<div className="mt-8 grid md:grid-cols-2 gap-4">
  <div className="bg-slate-100 p-4 rounded-xl">
    <p className="font-semibold">
      🏗️ Building Status
    </p>

    <p>
      {property.building_status || "Ready To Move"}
    </p>
  </div>

  <div className="bg-slate-100 p-4 rounded-xl">
    <p className="font-semibold">
      💰 Rate Per Sq.Ft
    </p>

    <p>
      ₹{property.rate_persqft?.toLocaleString() || "N/A"}
    </p>
  </div>
</div>
        </div>

        {/* Right Section */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl sticky top-10h-fit">
          <h2 className="text-4xl font-bold text-blue-600 mb-2">
  ₹{property.price?.toLocaleString() || "N/A"}
</h2>

<p className="text-slate-500 mb-6">
  ₹{property.rate_persqft?.toLocaleString() || "N/A"} / sq.ft
</p>

          <label className="block font-semibold mb-3">
            Select Visit Date
          </label>

          <label className="block font-semibold mb-3">
Select Visit Date
</label>

<input
type="date"
value={visitDate}
onChange={(e)=>setVisitDate(e.target.value)}
className="w-full border rounded-xl p-3 mb-4"
/>

<label className="block font-semibold mb-3">
Select Visit Time
</label>

<input
type="time"
value={visitTime}
onChange={(e)=>setVisitTime(e.target.value)}
className="w-full border rounded-xl p-3 mb-6"
/>

          <button
            onClick={handleBooking}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold mb-4 transition"
          >
            📅 Book Visit
          
          </button>

          <button
            onClick={handleFavorite}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
          >
            ❤️ Save Property
          </button>
<Link
href={`/assistant?property=${property.title}`}
>

<button

className="mt-4 w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"

>

🤖 Ask Aria About This Property

</button>

</Link>

          {message && (
            <div className="mt-6 bg-green-100 text-green-700 p-3 rounded-xl">
              {message}
            </div>
          )}
        </div>
      </div>
      <div className="mt-16 text-center text-slate-400">
<div className="mt-16">

<h2 className="text-3xl font-bold mb-8">

🏠 Similar Properties

</h2>

<p className="text-slate-500">

More recommendations coming soon...

</p>

</div>
Powered by

<span className="text-blue-600 font-semibold">

 Aria AI Real Estate Platform

</span>

</div>
    </div>
  );
}