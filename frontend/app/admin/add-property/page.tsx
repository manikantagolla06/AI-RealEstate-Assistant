"use client";

import { useState } from "react";

export default function AddProperty() {

  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    description: "",
    image_url: "",
    building_status: "",
    rate_persqft: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    await fetch(
      "http://127.0.0.1:8000/admin/properties",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          bedrooms: Number(form.bedrooms),
          bathrooms: Number(form.bathrooms),
          area: Number(form.area),
          rate_persqft: Number(
            form.rate_persqft
          )
        })
      }
    );

    alert("Property Added Successfully 🎉");
  };

  return (
    <div className="min-h-screen p-10">

      <h1 className="text-5xl font-bold mb-10">
        ➕ Add Property
      </h1>

      <div className="grid gap-4 max-w-2xl">

        <input
          name="title"
          placeholder="Title"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="location"
          placeholder="Location"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="bedrooms"
          placeholder="Bedrooms"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="bathrooms"
          placeholder="Bathrooms"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="area"
          placeholder="Area"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="image_url"
          placeholder="Image URL"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="building_status"
          placeholder="Building Status"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="rate_persqft"
          placeholder="Rate Per SqFt"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white py-3 rounded-xl"
        >
          Save Property
        </button>

      </div>

    </div>
  );
}