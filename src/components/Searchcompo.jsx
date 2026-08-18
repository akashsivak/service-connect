import React from 'react';
import  useState from "react";
import { FiSearch, FiSliders } from "react-icons/fi";


const Searchcompo = () => {
  return (
       <div className="w-full mx-10  p-1  lg:w-[90%] md:w-[90%] sm:w-[80%]">
         
         {/* Search Bar */}
         <div className="flex items-center text-white bg-gray-500 rounded-lg  px-4 py-2">
           <FiSearch className="text-white text-sm" />
   
           <input
             type="text"
             placeholder="Search for..."
             className="flex-1 bg-transparent outline-none px-3 text-sm text-white"
           />
   
           <FiSliders className="text-white text-sm cursor-pointer" />
         </div>
         </div>
  )
}

export default Searchcompo