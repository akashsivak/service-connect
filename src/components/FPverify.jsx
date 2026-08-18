import React from 'react'
import { BsArrowRightCircleFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
const FPverify = () => {
  const navigate = useNavigate();
  return (
    <>
   {/*8 FP Verify*/}
 <div className='flex flex-col  justify-center items-center mt-50 gap-5 px-4   '>

    <p className='text-sm font-normal text-gray-700 '>Enter your registered email or phone number to recieve an otp to reset your password</p>
      
   <div className='relative-full'></div>
    <input type="text"
     placeholder='Email'
     className='px-3 sm:w-full lg:w-85 md:w-80 rounded-lg h-10 bg-[#736A68] text-white outline-none font-light  ' />
      
     <input type="text"
     placeholder='Phone number'
     className='px-3 rounded-lg h-10 bg-[#736A68] text-white outline-none sm:w-full lg:w-85 md:w-80 font-light ' />


     <button onClick={()=>navigate("/Page")} className='bg-black h-13 w-70 px-7 rounded-full text-white shdow-2xl hover:bg-green-900 flex items-center mt-7'>
           
                     <span className='mx-auto text-lg font-medium'>Continue </span>
           
                    <span><BsArrowRightCircleFill className="w-8 h-8" /></span>
                    </button>
 </div>

    </>
  )
}

export default FPverify