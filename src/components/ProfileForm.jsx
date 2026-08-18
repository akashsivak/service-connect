import React from 'react'
import { BsArrowRightCircleFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { MdLock } from "react-icons/md";
import { FaRegCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const ProfileForm = () => {
   const navigate = useNavigate();
  return (
   <>
     {/* 7 Porfile form    */}
   <div className='flex flex-col items-center  mt-4 gap-4 w-full lg:max-w-sm' >

    <img src="profile.png" alt="" />

    
     <input type="text"
     placeholder='Value'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />

     
     <input type="text"
     placeholder='Fullname'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />
      
       
     <input type="text"
     placeholder='Adddress'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />

     
     <div className="relative w-full">
      < FaRegCalendarAlt  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-lg" />
             <input
               type="date"
               placeholder="DOB"
               className="w-full h-11 md:h-9 text-base md:text-sm px-4 rounded bg-[#736A68] text-white outline-none pl-9 pr-4"
             />
     </div>
      
     <div className="relative w-full">
       <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-lg" />
             <input
               type="text"
               placeholder="Email"
               className="w-full h-11 md:h-9 text-base md:text-sm px-4 rounded bg-[#736A68] text-white outline-none pl-9 pr-4"
             />
     </div>
      
     <input type="text"
     placeholder='Value'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />
      
     <input type="text"
     placeholder='Gender'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />
      
     <input type="text"
     placeholder='House name'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />
      
     <input type="text"
     placeholder='Landmark'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />
      
     <input type="text"
     placeholder='Pincode'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />
      
     <input type="text"
     placeholder='District'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />

     <input type="text"
     placeholder='State'
     className='px-3 rounded-sm h-10 bg-[#736A68] text-white outline-none w-full' />
      
      <button className='bg-black h-12 w-70 px-7 mt-2 mb-2 rounded-full text-white shdow-2xl hover:bg-green-900 flex items-center'
      onClick={()=>navigate("/Page9")}>
      
                <span className='mx-auto text-lg font-medium'>Continue </span>
      
               <span><BsArrowRightCircleFill className="w-8 h-8" /></span>
               </button>

    </div>
    </>
  )
}

export default ProfileForm