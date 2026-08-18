import React from 'react'
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { BsPencilSquare } from "react-icons/bs";
import { MdDeleteOutline } from "react-icons/md";

const ItemCard = ({title,text}) => {
  return (
    <>
    <div className='bg-white mx-auto p-4 mt-4 rounded-xl  '>
      
     <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>

  <h2 className='text-xl sm:text-2xl text-indigo-700 font-bold'>
    {title}
  </h2>

  <div className='flex flex-col sm:flex-row gap-4'>
    <button className='px-6 py-1 rounded-full border-2 border-indigo-700 bg-amber-50'>
      Sort
    </button>

    <button className='px-6 py-1 rounded-full bg-indigo-700 text-white'>
     {text}
    </button>
  </div>

</div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start '>
       

       <div className='bg-gray-200 rounded-xl p-4  mt-3'>
          <img className='rounded-lg w-full h-40 object-cover' src="/liquid.jpg" alt="" />
          <span className='block mt-4 font-semibold'>Home Services</span>
          <div className='flex items center justify-center gap-7 p-2'>
          <MdOutlineRemoveRedEye />
          <BsPencilSquare />
          <MdDeleteOutline />
          </div>
       </div>

       <div className='bg-gray-200 rounded-xl p-4 mx-auto mt-3'>
          <img className='rounded-lg w-full h-40 object-cover ' src="/liquid.jpg" alt="" />
          <span className='block mt-4 font-semibold'>Home Services</span>
          <div className='flex items center justify-center gap-7 p-2'>
          <MdOutlineRemoveRedEye />
          <BsPencilSquare />
          <MdDeleteOutline />
          </div>
       </div>
       <div className='bg-gray-200 rounded-xl p-4 mx-auto mt-3'>
          <img className='rounded-lg w-full h-40 object-cover' src="/liquid.jpg" alt="" />
          <span className='block mt-4 font-semibold'>Home Services</span>
          <div className='flex items center justify-center gap-7 p-2'>
          <MdOutlineRemoveRedEye />
          <BsPencilSquare />
          <MdDeleteOutline />
          </div>
       </div>
       <div className='bg-gray-200 rounded-xl p-4 mx-auto mt-3'>
          <img className='rounded-lg w-full h-40 object-cover' src="/liquid.jpg" alt="" />
          <span className='block mt-4 font-semibold'>Home Services</span>
          <div className='flex items center justify-center gap-7 p-2'>
          <MdOutlineRemoveRedEye />
          <BsPencilSquare />
          <MdDeleteOutline />
          </div>
       </div>
       <div className='bg-gray-200 rounded-xl p-4 mx-auto mt-3'>
          <img className='rounded-lg w-full h-40 object-cover' src="/liquid.jpg" alt="" />
          <span className='block mt-4 font-semibold'>Home Services</span>
          <div className='flex items center justify-center gap-7 p-2'>
          <MdOutlineRemoveRedEye />
          <BsPencilSquare />
          <MdDeleteOutline />
          </div>
       </div>
       <div className='bg-gray-200 rounded-xl p-4 mx-auto mt-3'>
          <img className='rounded-lg w-full h-40 object-cover' src="/liquid.jpg" alt="" />
          <span className='block mt-4 font-semibold'>Home Services</span>
          <div className='flex items center justify-center gap-7 p-2'>
          <MdOutlineRemoveRedEye />
          <BsPencilSquare />
          <MdDeleteOutline />
          </div>
       </div>

      </div>

    </div>
    
    
    </>
  )
}

export default ItemCard