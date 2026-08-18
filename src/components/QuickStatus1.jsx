import React from 'react'
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoSettings } from "react-icons/io5";
import { FaMagnifyingGlass } from "react-icons/fa6";

const QuickStatus1 = ({title}) => {
  return (
   <>
     
   <div className="w-full px-6 py-4">

  {/* TOP HEADER ROW */}
  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
    <h2 className="text-indigo-900 text-2xl font-bold whitespace-nowrap sm:max-w-s">
    {title}
    </h2>

     <div className="relative w-full md:max-w-xs">
              <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-700" />
              <input
                type="text"
                placeholder="Search here..."
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white shadow-sm outline-none text-sm"
              />
            </div>

    <div className="flex items-center gap-4">
      <IoMdNotificationsOutline className="text-xl" />
      <IoSettings className="text-xl" />

      <div className="flex items-center gap-4 p-3">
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


</div>



   </>
  )
}

export default QuickStatus1