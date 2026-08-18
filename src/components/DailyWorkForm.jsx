import React from 'react'
import { FaRegTrashAlt } from "react-icons/fa";
const DailyWorkForm = () => {
  return (
    <>
    
    <div className='bg-white rounded-xl w-full mx-auto shadow-sm p-6'>
     
     <h2 className='font-bold text-2xl'>Daily Work</h2>

     <div className='flex flex-col  p-5 gap-4'>

      <button className='bg-gray-100 hover:bg-gray-200 p-3 rounded-b-md transition w-[30%] text-sm font-medium'>Daily work</button>

      <button className='bg-gray-100 hover:bg-gray-200 p-3 rounded-b-md transition w-[30%]'>Details</button>
    

      <button className='bg-gray-100 hover:bg-gray-200 p-3 rounded-b-md transition w-[30%]'>Currency
        
        <select name="" id=""></select>

      </button>

      <div className='flex flex-wrap items-center justify-evenly gap-4'>

        <span className=' text-sm font-black'>Collar</span>

      <button className='px-3 py-1 bg-gray-200 rounded-full'>Add new +</button>
       <div className="basis-full h-0"></div>

      <button className=' flex-1 bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit'>Blue collar</button>

        <button className=' flex-1 bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit'>Lead Quantity</button>
          <button className='bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit flex-1'>Rate</button>
          <FaRegTrashAlt className='w-10' />

          <div className="basis-full h-0"></div>

          <button className=' flex-1 bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit'>White Collar</button>

        <button className=' flex-1 bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit'>Lead Quantity</button>
          <button className='bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit flex-1'>Rate</button>
          <FaRegTrashAlt className='w-10' />

         <div className="basis-full h-0"></div>

         <button className=' flex-1 bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit'>Grey collar</button>

        <button className=' flex-1 bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit'>Lead Quantity</button>
          <button className='bg-gray-100 hover:bg-gray-200 p-4 rounded-b-md transition  text-sm font-medium  w-fit flex-1'>Rate</button>
          <FaRegTrashAlt className='w-10' />


      

      </div>
     

     </div>
  
       <div className='flex flex-col sm:flex-row md:flex-row lg:justify-end   sm:justify-end items-center  p-3 gap-4 sm:gap-6 mt-6 '>
        <button className='bg-red-600 rounded-full px-6 py-2 shadow-sm hover:bg-red-500 transition w-full sm:w-auto whitespace-nowrap  '>Delete</button>
        <button className='bg-white rounded-full px-6 py-2 shadow-sm border-indigo-700 border-2 whitespace-nowrap hover:to-gray-400 w-full sm:w-auto'>Save as darft</button>
        <button className='bg-indigo-700 rounded-full px-6 py-2 shadow-sm hover:bg-indi w-full sm:w-auto '>Save</button>
       </div>

    </div>
     
    </>
  )
}

export default DailyWorkForm