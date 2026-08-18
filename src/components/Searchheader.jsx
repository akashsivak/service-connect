import React from 'react';
import { FaArrowLeft } from "react-icons/fa6";


const Searchheader = () => {
  return (
    <div className=' p-2 flex justify-center items-center'>
        <div className='w-full p-2 flex justify-start gap-3 items-center border border-black mx-3 '>
        <FaArrowLeft className='text-lg'/>
        <h1 className='font-semibold  text-3xl '>Search</h1>
        </div>
    </div>
  )
}

export default Searchheader