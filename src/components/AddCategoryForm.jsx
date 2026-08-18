import React from 'react'

const AddCategoryForm = () => {
  return (
    <>
      <div className='bg-white rounded-2xl p-6 shadow-sm ml-7 min-h-[520px] w-full flex flex-col max-w-md '>
      
      <h2 className='text-2xl text-indigo-800 font-bold p-3'>Add Category details</h2>
      <img className='rounded-xl w-full h-40 object-cover' src="/liquid.jpg" alt="" />

      <div className='flex flex-col gap-4 p-3'>
         <input className='border-2 border-gray-400 rounded-lg p-1' type="text" placeholder='Title' />
        <input className='border-2 border-gray-400 rounded-lg p-1' type="text" placeholder='Description' />
      </div>
         

         <div className='flex flex-row justify-between items-center mt-auto pt-6 gap-4'>
         
         <button className='border-2 border-indigo-600 rounded-full text-indigo-600 px-6 py-1'>Status</button>
         <button className='border-2 bg-orange-600 rounded-full text-white px-7 py-1 '>Delete</button>
         <button className='border-2 bg-indigo-600 rounded-full text-white px-7 py-1 '>Save</button>
             
         </div>

      </div>
    
    
    </>
  )
}

export default AddCategoryForm