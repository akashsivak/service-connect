import React from 'react';
import img1 from '../assets/img1.jpg';
import { useState } from 'react';
import { FaRegImages } from "react-icons/fa";
import { BiSolidVideos } from "react-icons/bi";
import { FaPlus } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { PiImageSquareBold, PiImagesSquareBold } from "react-icons/pi";
import { FaExclamationCircle } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Bookingdetails = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [descr, setdes] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");

    return (
        <div className='p-2 border-b rounded-2xl w-full flex justify-center'>
        
            <div className="p-2 border-b rounded-2xl mx-auto w-full max-w-md sm:max-w-lg md:max-w-xl">


                <div className='flex  items-center gap-3'>
                    <div className='w-10 h-10 bg-slate-300 rounded-full'>
                        <img src={img1} className='object-cover w-10 h-10 rounded-full' />
                    </div>


                    <div className='mx-1'>
                        <h1 className='text-xs'>Rohit Kumar</h1>
                        <h3 className='text-xs'>Electrician</h3>
                    </div>

                </div>


                <div className='flex flex-col p-1 mt-3 '>


                    <form className='flex flex-col space-y-3 w-full sm:w-[90%] md:w-[80%] " '>
                        <input type="text" placeholder="Name" value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none text-black
                             bg-white "/>


                        <input type="text" placeholder="Description" value={descr}
                            onChange={(e) => setdes(e.target.value)}
                            className="w-full h-20 px-4 text-lg border rounded-lg py-2 outline-none  bg-white text-black" />

                        <div className='relative'>
                            <input type='Text' placeholder='Images &Videos'
                                className='w-full p-3 rounded-xl bg-white text-gray-400 border border-gray-200' />
                            <FaRegImages className='absolute right-12 bottom-4 text-gray-300'/>
                        </div>

                        <div className='flex flex-wrap gap-3 mt-3 mx-2 '>
                            <button><PiImageSquareBold size={20} className='text-gray-500' /></button>
                            <button><PiImageSquareBold size={20} className='text-gray-500' /></button>
                            <button><PiImageSquareBold size={20} className='text-gray-500' /></button>
                            <button><FaPlus size={20} className='text-gray-500' /></button>
                        </div>


                        <label className='text-xs mb-3 mx-2'>From</label>
                        <div className='flex flex-col sm:flex-row gap-2 w-full'>
                            <div className='flex relative w-full sm:w-[70%]"'>


                                <input type='date'
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    placeholder='Date'
                                    className=' w-full border border-gray-200 rounded-lg p-2' />
                              
                            </div>


                            <input type='time'
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                placeholder='Time'
                                className=' w-full border border-gray-200 rounded-lg p-2 text-gray-400' />

                        </div>





                        <label className='text-xs mb-3 mx-2'>To</label>
                        <div className='flex flex-col sm:flex-row gap-2 w-full'>
                            <div className='flex relative w-full sm:w-[70%]"'>


                                <input type='date'
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    placeholder='Date'
                                    className=' w-full border border-gray-200 rounded-lg p-2' />
                            
                            </div>


                            <input type='time'
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                placeholder='Time'
                                className=' w-full border border-gray-200 rounded-lg p-2 text-gray-400' />

                        </div>


                    </form>
                    <div className='flex justify-center items-center p-2 mt-3'>

                        <button onClick={()=>navigate("/Page16")} className='bg-black p-2 rounded-full text-white flex items-center gap-2
 w-full sm:w-[80%] md:w-[60%] cursor-pointer'>
                            <span className='ml-auto text-center' >Reschedule Appointment</span>
                            <div className='w-8 h-8 bg-white rounded-full  flex ml-auto justify-center relative '><span className='absolute top-2'><FaArrowRight className='text-sm text-stone-800' /></span></div>

                        </button>
                    </div>
                    
                </div>



<div className=" w-full bg-white rounded-2xl shadow-lg p-5 border">

<h1 className='font-semibold'>
    Appointment
</h1>

<div className='p-3 w-full flex flex-col sm:flex-row gap-2'>
    <div className='p-2 w-full sm:w-1/2'>
June 10 2025
    </div>
 <div className='p-3 w-full flex flex-col sm:flex-row gap-2'>
    <div className='p-2 w-full sm:w-1/2'>
9:25 am
</div>
    </div>
    


</div>
<h2 className='text-xs font-semibold'>Invoice</h2>
<div className="overflow-x-auto"> 
<table className='min-w-[500px] w-full text-xs border-b"'>
    <thead>
        <tr>
                
            <th className="text-left py-1">Sl.no</th>
            <th className="text-right py-1">Description</th>
            <th className="text-right py-1">Qty</th>
            <th className="text-right py-1">Price</th>
            <th className="text-right py-1">Total</th>
          </tr>
          <tr className="border-b"></tr>
      


    </thead>
   <tbody>
          <tr>
            <td className="py-1 text-left">1</td>
            <td className='text-right py-1'>Bulb Change</td>
            <td className="text-center py-1">1</td>
            <td className="text-right py-1">300</td>
            <td className="text-right py-1">300</td>
          </tr>
        </tbody>

</table>
</div>
<div className='flex justify-end text-xs'>
    <span className='mr-10'>
        Grand Total
    </span>
    <span>300</span>
</div>



 <div className="mt-4">
        <p className="font-semibold text-blue-700">Terms and conditions</p>
        <p className="text-sm">Valid up to 1 month</p>
      </div>


<div className="mt-4">
        <div className="flex items-center gap-2 text-red-600 font-semibold">
          <span>Additional Requirements</span>
          <FaExclamationCircle />
        </div>
        <ul className="text-sm mt-1 list-disc ml-5">
          <li>Provide Ladder</li>
          <li>Bulb should be provided</li>
        </ul>
      </div>
        <div className='flex justify-center items-center p-2 mt-3'>

                        <button onClick={()=>navigate("/Page21")} className='bg-black p-2 rounded-full text-white flex items-center gap-2
 w-full sm:w-[80%] md:w-[60%] cursor-pointer
 '>
                            <span className='ml-auto text-center' >Accept and Pay Full</span>
                            <div className='w-8 h-8 bg-white rounded-full  flex ml-auto justify-center relative '><span className='absolute top-2'><FaArrowRight className='text-sm text-stone-800' /></span></div>

                        </button>
                    </div>




</div>


            </div>

        </div>
    );
}

export default Bookingdetails
