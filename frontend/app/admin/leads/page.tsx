"use client";

import { useEffect, useState } from "react";

export default function LeadsPage() {

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {

    const response = await fetch(
      "http://127.0.0.1:8000/leads"
    );

    const data = await response.json();

    setLeads(data);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        👥 Leads
      </h1>
    <div className="flex justify-between items-center mb-8">
<div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">

  <div className="bg-yellow-500 rounded-2xl p-5 text-white">
    <h3 className="text-3xl font-bold">
      {leads.filter((lead:any)=>lead.status==="New").length}
    </h3>
    <p>New Leads</p>
  </div>

  <div className="bg-green-600 rounded-2xl p-5 text-white">
    <h3 className="text-3xl font-bold">
      {leads.filter((lead:any)=>lead.status==="Interested").length}
    </h3>
    <p>Interested</p>
  </div>

  <div className="bg-blue-600 rounded-2xl p-5 text-white">
    <h3 className="text-3xl font-bold">
      {leads.filter((lead:any)=>lead.status==="Follow Up").length}
    </h3>
    <p>Follow Up</p>
  </div>

  <div className="bg-purple-600 rounded-2xl p-5 text-white">
    <h3 className="text-3xl font-bold">
      {leads.filter((lead:any)=>lead.status==="Visit Scheduled").length}
    </h3>
    <p>Site Visits</p>
  </div>

</div>
  <input
    type="text"
    placeholder="Search Lead..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="bg-slate-900 border border-slate-700 rounded-xl px-5 py-3 w-80"
  />

  <div className="bg-blue-600 rounded-xl px-6 py-3 font-semibold">
    Total Leads : {leads.length}
  </div>

</div>
      <div className="overflow-x-auto">

        <table className="w-full bg-slate-900 rounded-2xl overflow-hidden">

          <thead>

            <tr className="bg-slate-800 text-blue-400">

              <th className="text-left p-4">
                Name
              </th>

              <th className="text-left p-4">
                Phone
              </th>

              <th className="text-left p-4">
                Location
              </th>

              <th className="text-left p-4">
                Budget
              </th>

              <th className="text-left p-4">
                BHK
              </th>
              <th className="text-left p-4">
                Created
              </th>
              <th className="text-left p-4">
                Status
              </th>
              <th className="text-left p-4">
                Action
              </th>
            </tr>

          </thead>

          <tbody>

            {leads
  .filter((lead: any) =>
    lead.name.toLowerCase().includes(search.toLowerCase())
  )
  .map((lead: any) => (

              <tr
  key={lead.id}
  className="border-b border-slate-800 hover:bg-slate-900 transition"
>

                <td className="p-4">

  <div className="flex items-center gap-3">

    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white">

      {lead.name.charAt(0).toUpperCase()}

    </div>

    <div>

      <p className="font-semibold">
        {lead.name}
      </p>

      <p className="text-xs text-slate-400">
        Lead
      </p>

    </div>

  </div>

</td>

                <td className="p-4">
                  {lead.phone}
                </td>

                <td className="p-4">
                  {lead.location}
                </td>

                <td className="p-4">
                  {lead.budget}
                </td>

                <td className="p-4">
                  {lead.bhk}
                </td>
                <td className="p-4">
                  {new Date(lead.created_at).toLocaleDateString()}
                </td>
                
                <td className="p-4">

  <select
    value={lead.status}
    onChange={async (e) => {

      await fetch(
        `http://127.0.0.1:8000/leads/${lead.id}?status=${e.target.value}`,
        {
          method: "PUT"
        }
      );

      fetchLeads();

    }}
    className={`
text-white
font-semibold
p-2
rounded-lg
${
  lead.status === "New"
    ? "bg-yellow-500"
    : lead.status === "Interested"
    ? "bg-green-600"
    : lead.status === "Follow Up"
    ? "bg-blue-600"
    : lead.status === "Visit Scheduled"
    ? "bg-purple-600"
    : "bg-red-600"
}
`}
  >

    <option value="New">
      New
    </option>

    <option value="Interested">
      Interested
    </option>

    <option value="Follow Up">
      Follow Up
    </option>

    <option value="Visit Scheduled">
      Visit Scheduled
    </option>

    <option value="Closed">
      Closed
    </option>

  </select>

</td>
<td className="p-4">

  <button
    onClick={async () => {

      if (confirm("Delete this lead?")) {

        await fetch(
          `http://127.0.0.1:8000/leads/${lead.id}`,
          {
            method: "DELETE",
          }
        );

        fetchLeads();

      }

    }}
    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
  >
    Delete
  </button>

</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}