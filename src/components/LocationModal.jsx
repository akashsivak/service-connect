import React from 'react'
import { useNavigate } from "react-router-dom";

const LocationModal = () => {
   const navigate = useNavigate();
  return (
    <>
    <div className='fixed inset-0 bg-black/40 flex justify-center items-center'>

 <div className='w-[90%] max-w-sm bg-white rounded-2xl p-6 mb-24 shadow-2xl'>
     <h2 className='text-2xl text-black text-center font-semibold'>Allow Location</h2>

     <button className='w-[70%] h-12 bg-black rounded-full mb-4 ml-11 mt-4 text-white shadow-sm ' 
     onClick={() =>navigate("/Page5")}>Allow</button>

     <p className='px-3 text-sm'>Manually Enter Location</p>

     <input type="text"
     placeholder='Value'
     className='px-3 rounded-sm h-8 bg-[#736A68] text-white outline-none' />
    </div>

    

    </div>
   
    </>
  )
} 

export default LocationModal