import React from 'react'
import { MdOutlineOpenInNew } from "react-icons/md";

const ServiceType = () => {
  return (
    <div className="
      bg-white 
      rounded-xl 
      
      sm:w-auto 
      md:w-[60%] 
      lg:w-[30%] 
      mx-auto 
      shadow-sm
      p-5
    ">

      {/* Header */}
      <div className='flex items-center justify-between mb-4'>
        <h1 className='font-bold text-indigo-900 text-lg sm:text-xl'>
          Type
        </h1>
        <MdOutlineOpenInNew className="text-indigo-700" />
      </div>

      {/* Options */}
      <div className='flex flex-col gap-4'>

        <button className='p-3 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-medium transition'>
          Daily work
        </button>

        <button className='p-3 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-medium transition'>
          One time lead
        </button>

        <button className='p-3 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl text-sm font-semibold transition'>
          + Add New
        </button>

      </div>

    </div>
  )
}

export default ServiceType
