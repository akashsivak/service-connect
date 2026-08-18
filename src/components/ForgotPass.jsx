import React from 'react'
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
const ForgotPass = () => {
  const navigate = useNavigate();
  return (
      <>
        
        <div className="w-full h-20 bg-[#1f2430] flex items-center px-4">
          <IoIosArrowDropleftCircle onClick={()=>navigate("/Page2")} className="text-white w-10 h-10 cursor-pointer" />
          <h2 className="text-white ml-3 text-lg font-semibold">
           FORGOT PASSWORD
          </h2>
        </div>
      </>
    )
}

export default ForgotPass