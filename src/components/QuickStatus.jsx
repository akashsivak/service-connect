import React from 'react'
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoSettings } from "react-icons/io5";

const stats = [
  { value: "24K", label: "Total Users", color: "bg-indigo-500" },
  { value: "82K", label: "Online", color: "bg-green-500" },
  { value: "200", label: "Service Request", color: "bg-yellow-500" },
  { value: "89", label: "Lead Request", color: "bg-cyan-500" },
  { value: "89", label: "Active Service", color: "bg-purple-500" },
  { value: "89", label: "Complaints", color: "bg-red-500" },
];
function QuickStatus  ({title})  {
  return (
   <>
     
   <div className="w-full px-6 py-4">

  {/* TOP HEADER ROW */}
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-indigo-900 text-2xl font-bold whitespace-nowrap">
      {title}
    </h2>

    <div className="flex items-center gap-4">
      <IoMdNotificationsOutline className="text-xl" />
      <IoSettings className="text-xl" />

      <div className="flex items-center gap-2">
        <img
          src="/profile3.jpg"
          className="h-9 w-9 rounded-full"
        />
        <div className="text-sm">
          <p className="font-medium">Nabila A</p>
          <p className="text-gray-500">Admin</p>
        </div>
      </div>
    </div>
  </div>

  {/* STATS ROW */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
    {stats.map((stat, index) => (
      <div
        key={index}
        className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm"
      >
        <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center text-white`}>
          👤
        </div>
        <div>
          <p className="font-bold text-lg">{stat.value}</p>
          <p className="text-sm text-gray-500">{stat.label}</p>
        </div>
      </div>
    ))}
  </div>

</div>



   </>
  )
}

export default QuickStatus