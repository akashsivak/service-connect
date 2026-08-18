import React from 'react'

const Banner = () => {
  return (
   <>
   <div className='relative w-full mx-auto max-w-md mt-5 flex flex-col items-center '>
     <div className=' relative bg-gray-800 w-[90%] p-6 text-white overflow-hidden rounded-2xl'>
     <div className='flex justify-between items-start'>

        <div>

            <span className='text-sm font-semibold'>25% off</span>
            <h2 className='text-2xl font-semibold'>Today's Special</h2>
        </div>

        <button className='text-sm font-bold'>
            see all
        </button>
     </div>

     <p className='text-sm text-gray-200 mt-3 max-w-max font-bold'>
        Get a discount for every course order only valid for today!--
     </p>
     </div>
   </div>
   </>
  )
}

export default Banner