import React from 'react'
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoSettings } from "react-icons/io5";
const AdminMain1 = () => {
  return (
   <>
   
   <div className="flex items-center justify-between mb-6">
           <h2 className="text-indigo-900 text-2xl font-bold whitespace-nowrap">
             Booking Details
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
   
   </>
  )
}

export default AdminMain1