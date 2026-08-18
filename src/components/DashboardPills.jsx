import React from 'react'
import { useNavigate } from 'react-router-dom';

const DashboardPills = () => {
  const navigate = useNavigate();
    const pills = [
  { label: "Registered Services", count: 12 ,percentage: 168.001,onclick: ()=>navigate("/Page69")},
  { label: "Revived quotes", count: 12 ,percentage: 168.001,onclick: ()=>navigate("/Page72") },
  { label: "Active Bookings", count: 12 ,percentage: 168.001 },
  { label: "Requests", count: 12 ,percentage: 168.001,onclick: ()=>navigate("/Page70") },
];
  return (
    <div className='grid grid-cols-2 h-full w-full p-4 gap-4 '>
       {pills.map((pill, index) => (
        <div 
        onClick={pill.onclick}
        key={index} className="bg-white rounded-3xl shadow-xl p-2">
          <h2 className="text-sm font-semibold mb-2 ml-2">{pill.label}</h2>
          <div className="flex items-center gap-4  flex flex-col justify-center ">
            <div className='flex items-center gap-6'>
                <div className="inline-block w-10 h-10 rounded-full bg-[#67788F]"></div>
                <span><p className="text-gray-600 font-semibold">{pill.count}</p></span>
            </div>
            <span><p className="text-green-500">+{pill.percentage}%</p> </span>
          </div>
        </div>
        ))}
    </div>
  )
}

export default DashboardPills
