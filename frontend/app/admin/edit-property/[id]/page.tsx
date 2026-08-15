"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function EditProperty() {
  const params = useParams();

  const [form, setForm] = useState<any>({});

  useEffect(() => {
    fetchProperty();
  }, []);

  const fetchProperty = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/properties/${params.id}`
      );

      const data = await response.json();

      console.log("FETCHED PROPERTY:", data);

      setForm(data);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const updateProperty = async () => {
    try {
      const payload = {
        title: form.title || "",
        location: form.location || "",
        price: Number(form.price) || 0,
        bedrooms: Number(form.bedrooms) || 0,
        bathrooms: Number(form.bathrooms) || 0,
        area: Number(form.area) || 0,
        description: form.description || "",
        image_url: form.image_url || "",
        building_status: form.building_status || "",
        rate_persqft: Number(form.rate_persqft) || 0,
      };

      console.log("SENDING:", payload);

      const response = await fetch(
        `http://127.0.0.1:8000/admin/properties/${params.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      console.log("STATUS:", response.status);
      console.log("RESPONSE:", data);

      if (!response.ok) {
        alert(
          JSON.stringify(data, null, 2)
        );
        return;
      }

      alert("Property Updated Successfully 🎉");

      fetchProperty();

    } catch (error) {
      console.error("Update Error:", error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="min-h-screen p-10 bg-slate-100">
      <h1 className="text-5xl font-bold mb-8">
        ✏️ Edit Property
      </h1>

      <div className="grid gap-4 max-w-3xl bg-white p-8 rounded-3xl shadow-lg">

        <input
          name="title"
          value={form.title || ""}
          onChange={handleChange}
          placeholder="Title"
          className="border p-3 rounded-xl"
        />

        <input
          name="location"
          value={form.location || ""}
          onChange={handleChange}
          placeholder="Location"
          className="border p-3 rounded-xl"
        />

        <input
          name="price"
          value={form.price || ""}
          onChange={handleChange}
          placeholder="Price"
          className="border p-3 rounded-xl"
        />

        <input
          name="bedrooms"
          value={form.bedrooms || ""}
          onChange={handleChange}
          placeholder="Bedrooms"
          className="border p-3 rounded-xl"
        />

        <input
          name="bathrooms"
          value={form.bathrooms || ""}
          onChange={handleChange}
          placeholder="Bathrooms"
          className="border p-3 rounded-xl"
        />

        <input
          name="area"
          value={form.area || ""}
          onChange={handleChange}
          placeholder="Area"
          className="border p-3 rounded-xl"
        />

        <input
          name="image_url"
          value={form.image_url || ""}
          onChange={handleChange}
          placeholder="Image URL"
          className="border p-3 rounded-xl"
        />

        <input
          name="building_status"
          value={form.building_status || ""}
          onChange={handleChange}
          placeholder="Building Status"
          className="border p-3 rounded-xl"
        />

        <input
          name="rate_persqft"
          value={form.rate_persqft || ""}
          onChange={handleChange}
          placeholder="Rate Per SqFt"
          className="border p-3 rounded-xl"
        />

        <textarea
          name="description"
          value={form.description || ""}
          onChange={handleChange}
          placeholder="Description"
          className="border p-3 rounded-xl h-40"
        />

        <button
          onClick={updateProperty}
          className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
        >
          Save Changes
        </button>

      </div>
    </div>
  );
}