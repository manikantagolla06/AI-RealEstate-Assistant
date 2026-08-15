"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [pincode, setPincode] = useState("");
    const [occupation, setOccupation] = useState("");
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const userId = localStorage.getItem("user_id");

      const response = await api.get(`/users/${userId}`);

      setName(response.data.name);
      setEmail(response.data.email);
      setPhone(response.data.phone_number || "");
      setRole(response.data.role);
      setAddress(response.data.address || "");
setCity(response.data.city || "");
setState(response.data.state || "");
setPincode(response.data.pincode || "");
setOccupation(response.data.occupation || "");
    } catch (error) {
      console.error(error);
    }
  };

  const updateProfile = async () => {
    try {
      const userId = localStorage.getItem("user_id");

      await api.put(`/users/${userId}`, {
  name,
  phone_number: phone,
  address,
  city,
  state,
  pincode,
  occupation,
});

      alert("✅ Profile Updated Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-10">

      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl p-10">

        <div className="text-center mb-10">

        <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-5xl font-bold text-white shadow-xl">

            {name ? name.charAt(0).toUpperCase() : "U"}

        </div>

        <h1 className="text-4xl font-bold mt-6">
            My Profile
        </h1>

        <p className="text-slate-500 mt-2">
            Manage your account information
        </p>

        </div>

          
        

        <div className="space-y-6">

          <div>
            <label className="font-semibold">
              Full Name
            </label>

            <input
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-semibold">
              Email
            </label>

            <input
              value={email}
              disabled
              className="w-full mt-2 border rounded-xl p-3 bg-slate-100"
            />
          </div>

          <div>
            <label className="font-semibold">
              Phone Number
            </label>

            <input
              value={phone}
              onChange={(e)=>setPhone(e.target.value)}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="font-semibold">
              Role
            </label>

            <input
              value={role}
              disabled
              className="w-full mt-2 border rounded-xl p-3 bg-slate-100"
            />
          </div>
            <div>
            <label className="font-semibold">
                Address
            </label>

            <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full mt-2 border rounded-xl p-3"
            />
            </div>
            <div className="grid grid-cols-2 gap-4">

  <div>

    <label className="font-semibold">
      City
    </label>

    <input
      value={city}
      onChange={(e) => setCity(e.target.value)}
      className="w-full mt-2 border rounded-xl p-3"
    />

  </div>

  <div>

    <label className="font-semibold">
      State
    </label>

    <input
      value={state}
      onChange={(e) => setState(e.target.value)}
      className="w-full mt-2 border rounded-xl p-3"
    />

  </div>

</div>
<div className="grid grid-cols-2 gap-4">

  <div>

    <label className="font-semibold">
      Pincode
    </label>

    <input
      value={pincode}
      onChange={(e) => setPincode(e.target.value)}
      className="w-full mt-2 border rounded-xl p-3"
    />

  </div>

  <div>

    <label className="font-semibold">
      Occupation
    </label>

    <input
      value={occupation}
      onChange={(e) => setOccupation(e.target.value)}
      className="w-full mt-2 border rounded-xl p-3"
    />

  </div>

</div>
          <button
            onClick={updateProfile}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 font-semibold"
          >
            Save Changes
          </button>

        </div>

      </div>
</div>
    
  );
}