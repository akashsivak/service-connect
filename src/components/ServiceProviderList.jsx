import React from 'react'

const users = [
  {
    name: "Samanta William",
    status: "Not Verified",
    statusColor: "bg-orange-400",
  },
  {
    name: "Tony Soap",
    status: "Not Verified",
    statusColor: "bg-orange-400",
  },
  {
    name: "Karen Hope",
    status: "Active",
    statusColor: "bg-green-400",
  },
];

const ServiceProviderList = () => {
  return (
   <>
   
   <div className="bg-white rounded-2xl shadow-lg p-6 max-w-7xl mx-auto">
 <thead className="border-b text-gray-500 text-sm">
  <tr>
    <th className="p-3"><input type="checkbox" /></th>
    <th className="p-3 text-left">Name</th>
    <th className="p-3">ID</th>
    <th className="p-3">Date</th>
    <th className="p-3">Verified by</th>
    <th className="p-3">Location</th>
    <th className="p-3">Contact</th>
    <th className="p-3">Status</th>
    <th className="p-3">Action</th>
  </tr>
</thead>


<tbody>
  {users.map((user, index) => (
    <tr key={index} className="border-b last:border-none hover:bg-gray-50">
      
      {/* Checkbox */}
      <td className="p-3">
        <input type="checkbox" />
      </td>

      {/* Name + Avatar */}
      <td className="p-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-300"></div>
          <span className="font-medium text-indigo-900">
            {user.name}
          </span>
        </div>
      </td>
      

      {/* ID */}
      <td className="p-3 text-indigo-600">
        #123456789
      </td>

      {/* Date */}
      <td className="p-3 text-gray-500">
        March 25, 2021
      </td>

      {/* Verified */}
      <td className="p-3 text-center">-</td>

      {/* Location */}
      <td className="p-3 text-center">Jakarta</td>

      {/* Contact */}
      <td className="p-3">
        <div className="flex gap-2 justify-center">
          <span className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">📞</span>
          <span className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">✉️</span>
        </div>
      </td>

      {/* Status */}
      <td className="p-3 text-center">
        <span className={`px-4 py-1 text-white text-xs rounded-full ${user.statusColor}`}>
          {user.status}
        </span>
      </td>

      {/* Action */}
      <td className="p-3 text-center">⋯</td>
    </tr>



  ))}
</tbody>
<div className="flex justify-between items-center mt-4 text-sm text-gray-500">
  <span>Showing 1–5 from 100 data</span>

  <div className="flex gap-2">
    <button className="w-8 h-8 rounded-full border">1</button>
    <button className="w-8 h-8 rounded-full border">2</button>
    <button className="w-8 h-8 rounded-full border">3</button>
  </div>
</div>


</div>

   </>
  )
}

export default ServiceProviderList