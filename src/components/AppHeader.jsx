import React from 'react'
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { Navigate } from 'react-router-dom';
import { useNavigate } from "react-router-dom";


const AppHeader = ({title = "OTP VERIFICATION",onBackClick}) => {
  const navigate = useNavigate();

  return (
    <>
      {/* 4  App Header*/}
      <div className="w-full h-20 bg-[#1f2430] flex items-center px-4">
        <IoIosArrowDropleftCircle onClick={onBackClick} className="text-white w-10 h-10"  />
        <h2 className="text-white ml-3 text-lg font-semibold">
          {title}
        </h2>
      </div>
    </>
  )
}

export default AppHeader
