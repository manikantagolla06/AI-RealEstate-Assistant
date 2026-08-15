"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";
import Link from "next/link";
export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    fetchAppointments();
  }, []);
  const cancelAppointment = async (appointmentId: string) => {
    try {
      await api.put(`/appointments/cancel/${appointmentId}`);

      alert("Appointment Cancelled");

      fetchAppointments();
    } catch (error) {
      console.error(error);
    }
  };
  const fetchAppointments = async () => {
    try {
     const userId = localStorage.getItem("user_id");

const response = await api.get(
  `/appointments/${userId}`
);
      setAppointments(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <div className="flex justify-between items-center mb-10">

  <div>

    <h1 className="text-5xl font-bold">
      📅 My Site Visits
    </h1>

    <p className="text-slate-500 mt-2">
      Track your upcoming property visits.
    </p>

  </div>

  <div className="bg-blue-600 text-white rounded-2xl px-6 py-4 text-center">

    <p className="text-3xl font-bold">
  {
    appointments.filter(
      (appointment) =>
        appointment.status !== "Cancelled"
    ).length
  }
</p>

    <p className="text-sm">
      Appointments
    </p>

  </div>

</div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appointments.filter(
  (appointment) => appointment.status !== "Cancelled"
).length === 0 && (
  <div className="col-span-full bg-white rounded-3xl shadow-xl p-10 text-center">

    <div className="text-6xl mb-4">📅</div>

    <h2 className="text-3xl font-bold">
      No Site Visits Yet
    </h2>

    <p className="text-slate-500 mt-3">
      Start exploring properties and book your first site visit.
    </p>

    <Link href="/properties">

      <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl">

        Browse Properties

      </button>

    </Link>

  </div>
)}
        {appointments
  .filter(
    (appointment) => appointment.status !== "Cancelled"
  )
  .map((appointment) => (
  <div
    key={appointment.appointment_id}
    className="bg-white rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
  >

    <img
      src={
        appointment.image_url ||
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80"
      }
      className="w-full h-56 object-cover hover:scale-110 transition duration-500"
      alt={appointment.title}
    />

    <div className="p-5">
      <div className="flex justify-between items-center mb-4">

  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
    Site Visit
  </span>

</div>
      <h2 className="text-2xl font-bold">
        {appointment.title}
      </h2>

      <p className="text-slate-500 mt-2">
        📍 {appointment.location}
      </p>
      <p className="text-xs text-slate-400 mt-1">
  Appointment ID:
  #{appointment.appointment_id.slice(0,8)}
</p>
      <p className="text-blue-600 font-bold mt-2">
        ₹{appointment.price?.toLocaleString()}
      </p>

      <p className="text-slate-500 mt-2">
        {appointment.bedrooms} BHK • {appointment.area} Sq.ft
      </p>

      <p className="mt-4">
        📅 <b>Date:</b>{" "}
        {new Date(appointment.visit_date).toLocaleDateString()}
      </p>

      <p>
        🕒 <b>Time:</b> {appointment.visit_time}
      </p>

      <div className="mt-4">

<span
className={`

inline-flex
items-center
px-4
py-2
rounded-full
font-semibold
text-sm

${
appointment.status?.toLowerCase()==="confirmed"

?"bg-green-100 text-green-700"

:appointment.status?.toLowerCase()==="cancelled"

?"bg-red-100 text-red-700"

:"bg-yellow-100 text-yellow-700"

}

`}
>

{appointment.status==="Confirmed" && "✅ "}
{appointment.status==="Pending" && "🟡 "}
{appointment.status==="Cancelled" && "❌ "}

{appointment.status}

</span>

</div>
<div className="flex gap-3 mt-6">

<Link
href={`/properties/${appointment.property_id}`}
className="flex-1"
>

<button
className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 transition"
>

View Property

</button>

</Link>
<button
  onClick={() =>
    cancelAppointment(appointment.appointment_id)
  }
  disabled={appointment.status === "Cancelled"}
  className={`flex-1 rounded-xl py-3 transition text-white

  ${
    appointment.status === "Cancelled"
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-red-600 hover:bg-red-700"
  }
  `}
>
  {appointment.status === "Cancelled"
    ? "Cancelled"
    : "Cancel Appointment"}
</button>

</div>

    </div>

  </div>

))}
      </div>
    </div>
  );
}