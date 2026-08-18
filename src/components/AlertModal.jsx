import React from 'react'
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
const AlertModal = () => {
  const navigate = useNavigate();
  return (
   
    <>
    {/* 9 Alert modal*/}
    <div className='fixed inset-0 bg-black flex justify-center items-center'>
     
     <div className='relative bg-white rounded-2xl w-full max-w-xs sm:max-w-sm mx-5 p-6 mb-4 shadow-2xl flex flex-col items-center justify-center gap-4'>

        <img src="/congrat.png" alt="" />
        <IoClose
  className="absolute top-4 right-4 text-gray-500 text-xl cursor-pointer hover:text-black"
  onClick={()=>navigate("/Page10")}
/>

    

        <h2 className='text-black flex justify-center font-bold'>Congratulations</h2>

        <span className='text-sm  text-center text-gray-600 max-w-xs mx-auto'>Your Account is ready  to use.You will be reflected to the home page in a few seconds.</span>

        <div className="w-10 h-10 border-4 border-gray-300 border-t-[#1f2430] rounded-full animate-spin"></div>

     </div>

    </div>
    </>
  )
}

export default AlertModal