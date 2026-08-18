import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { FaRegBell } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
const AppHeader1 = () => {
   const navigate = useNavigate();
  return (
    <>
    <div className="w-full h-20 bg-[#1f2430] flex items-center  justify-between px-4 ">

        {/* Left side */}

        <div className='flex items-center gap-3'>
           <GiHamburgerMenu onClick={()=>navigate("/Page37")} className="text-white w-6 h-6" />
            <h2 className="text-white ml-3 text-lg font-semibold whitespace-nowrap">
             SERVICE CONNECT
            </h2>
        </div>
          

          <div className='flex items-center gap-3 px-3'>
           <FaRegBell onClick={()=>navigate("/Page40")} className='text-white w-6 h-6 ' />

           <div className='w-9 h-9 rounded-full bg-gray-400 cursor-pointer flex items-center justify-between'>
            <img src="/profile.png" alt="" onClick={()=>navigate("/Page92")} className='w-9 h-9 rounded-full object-cover cursor-pointer' />
           </div>

          </div>

            
          </div>

    </>
    

         
  )
}

export default AppHeader1