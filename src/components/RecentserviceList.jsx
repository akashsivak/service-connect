import React from 'react'
import { Calendar, Clock } from "lucide-react";


const services = [
  {
    title: "Tap Repair",
    user: "Keshavan",
    status: "Booked",
    date: "March 20, 2021",
    time: "09.00 - 10.00 AM",
    color: "bg-indigo-600",
  },
  {
    title: "Drain Blockage",
    user: "Keshavan",
    status: "Complaint",
    date: "March 20, 2021",
    time: "09.00 - 10.00 AM",
    color: "bg-orange-500",
  },
  {
    title: "Light Change",
    user: "Keshavan",
    status: "Completed",
    date: "March 20, 2021",
    time: "09.00 - 10.00 AM",
    color: "bg-yellow-400",
  },
  {
    title: "Fan Repair",
    user: "Thomas",
    status: "Completed",
    date: "March 20, 2021",
    time: "09.00 - 10.00 AM",
    color: "bg-indigo-900",
  },
];
const RecentserviceList = () => {
  return (
   <>
   
    <div className='bg-white rounded-xl p-5 shadow-sm'>
      <h2 className='text-indigo-900 font-bold'>Recent services details</h2>
      <span className='text-xs text-gray-500'>Thursday 10th april,2021</span>
    </div>


    <div className='space-y-4 w-full max-w-xs mt-4'>
      
      {services.map((service,index)=>(

      <div
       key={index}
       className='relative bg-white p-4 rounded-xl shadow-sm flex gap-4'
      >
        
        <div className={`w-2 rounded-full ${service.color}`} />


        <div className='flex-1 '>

            <h4 className='font-semibold text-indigo-800'>{service.title}</h4>


            <p className='text-sm text-gray-500'>{service.user}</p>


            <p className='text-xs text-gray-400 mb-2'>{service.status}</p>


            <div className='flex items-center gap-4 text-xs text-gray-400'>


                <div className='flex items-center gap-1'>

                     <Calendar size={14} className="text-orange-400" />
                     {service.date}
                </div>

                <div className='flex items-center gap-1'>
                      <Clock size={14} className="text-orange-400" />
                      {service.time}
                </div>
            </div>

        </div>
        
      </div>

      ))}
        

        <div className='w-full max-w-xs p-3 bg-gray-400 rounded-3xl flex items-center justify-center'>

            <button className='text-indigo-700 font-bold'>View more</button>
        </div>

      



    </div>
   
   </>
  )
}

export default RecentserviceList