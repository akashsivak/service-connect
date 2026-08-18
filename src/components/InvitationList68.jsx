import React from 'react'
import { FaFacebookF, FaTwitter, FaGooglePlusG } from "react-icons/fa6";
import { RiWhatsappFill } from "react-icons/ri";

const InvitationList = () => {
  return (
    <div className='w-full bg-[#DEDCDC] p-4 md:p-5 lg:p-6 flex-shrink-0'>
      <div className="my-3 h-1 w-full bg-gray-200 shadow-md"></div>
      <h3 className='font-semibold text-lg md:text-xl lg:text-2xl mb-3 md:mb-4'>Share Invite Via</h3>
      <div className='flex gap-3 md:gap-4 lg:gap-5'>
        <a href="#">
          <div className='w-8 h-8 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow'>
            <FaFacebookF className='text-blue-600 text-base md:text-2xl lg:text-3xl'/>
          </div>
        </a>
        <a href="#">
          <div className='w-8 h-8 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow'>
            <FaTwitter className='text-blue-400 text-base md:text-2xl lg:text-3xl'/>
          </div>
        </a>
        <a href="#">
          <div className='w-8 h-8 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow'>
            <FaGooglePlusG className='text-red-500 text-base md:text-2xl lg:text-3xl'/>
          </div>
        </a>
        <a href="#">
          <div className='w-8 h-8 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow'>
            <RiWhatsappFill className='text-green-600 text-base md:text-2xl lg:text-3xl'/>
          </div>
        </a>
      </div>
    </div>
  )
}

export default InvitationList
