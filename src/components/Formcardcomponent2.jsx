import React from 'react';
import { MdOutlineMailOutline } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import { SiMaxplanckgesellschaft } from 'react-icons/si';
import { FaArrowRight } from "react-icons/fa";
import { LuEyeOff } from "react-icons/lu";

const Formcardcomponent2 = () => {
    return (
        <div className='p-4 flex justify-center items-center bg-slate-200'>
            <div className='w-full p-3  border  rounded space-y-3'>
                <h1 className='font-semibold '>
                        Getting Started !</h1>


                <div className="relative w-full">
                    {/* Icon */}
                    <MdOutlineMailOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                    {/* Input */}
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none   bg-gray-500 text-white"
                    />
                    
                </div>


                <div className="relative w-full">
                    {/* Icon */}
                    <CiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                    {/* Input */}
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none   bg-gray-500 text-white"
                    />
                    <LuEyeOff className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>


                <div className="relative w-full">
                    {/* Icon */}
                    <CiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                    {/* Input */}
                    <input
                        type="password"
                        placeholder=" Confirm Password"
                        className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none  bg-gray-500 text-white"
                    />
                    <LuEyeOff className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>



                <div className='flex gap-3 p-2 text-xs'>
                    <input type="checkbox" />
                    <span>Agree to terms and conditions</span>

                </div>
          




            
      <div className='flex justify-center items-center p-2'>

    <button className='bg-black p-2 text-center rounded-full  text-white flex justify-center w-[90%] sm:w-[60%] md:w-[50%] lg:w-[50%]'>
                    <span className='ml-auto text-center' >Sign in</span>
                    <div className='w-8 h-8 bg-white rounded-full  flex ml-auto justify-center relative '><span className='absolute top-2'><FaArrowRight className='text-sm text-stone-800' /></span></div>

                </button>
                </div>





            </div>
            
        </div>
    );
}

export default Formcardcomponent2