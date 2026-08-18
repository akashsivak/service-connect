import React from 'react'
import { IoIosSearch } from "react-icons/io";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
const Search = () => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-md mx-auto mt-6 px-3">

      {/* SEARCH BAR */}
      <div className="
        flex items-center
        bg-[#736A68]
        h-14
        rounded-full
        px-4
        shadow-md
      ">
        <IoIosSearch className="text-white text-xl" />

        <input
          type="text"
          placeholder="Search for.."
          className="
            flex-1
            bg-transparent
            text-white
            placeholder-gray-300
            outline-none
            px-4
          "
        />
        <button className='h-8 w-8 rounded shadow-md flex items-center justify-center bg-white'>

              <HiOutlineAdjustmentsHorizontal className="text-white-700 h-8 w-8" />
        </button>

        

      </div>

      <div className='bg-white flex h-10 rounded-full border border-gray-200 overflow-hidden'>

        <button className='flex-1 bg-[#1f2430] text-white rounded-full '>

            Near By
        </button>

        <button className='flex-1 text-gray-700'>

            10 KM
        </button>

        <button className='flex-1 text-gray-700'>
          All
        </button>
      </div>

    </div>
  )
}

export default Search
