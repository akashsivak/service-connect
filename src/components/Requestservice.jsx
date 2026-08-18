import React from 'react';
import img1 from '../assets/img1.jpg';
import { useState } from 'react';
import { FaRegImages } from "react-icons/fa";
import { BiSolidVideos } from "react-icons/bi";
import { FaPlus } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { PiImageSquareBold, PiImagesSquareBold } from "react-icons/pi";
import { useNavigate } from 'react-router-dom';

const Requestservice = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [descr, setdes] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");

    return (
        <div className='p-4'>
            <div>
                <div className='flex'>
                    <div className='w-10 h-10 bg-slate-300 rounded-full'>
                        <img src={img1} className='object-cover w-10 h-10 rounded-full' />
                    </div>
                    <div className='mx-3'>
                        <h1 className='text-xs'>Rohit Kumar</h1>
                        <h3 className='text-xs'>Electrician</h3>
                    </div>
                </div>


                <div className='flex flex-col w-full mt-3 '>


                    <form className='flex flex-col space-y-3  '>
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

                        <div className='flex gap-3 mt-3 mx-2 w-full '>
                            <button><PiImageSquareBold size={20} className='text-gray-500' /></button>
                            <button><PiImageSquareBold size={20} className='text-gray-500' /></button>
                            <button><PiImageSquareBold size={20} className='text-gray-500' /></button>
                            <button><FaPlus size={20} className='text-gray-500' /></button>
                        </div>


                        <label className='text-xs mb-3 mx-2'>From</label>
                        <div className='flex w-full'>
                            <div className='flex relative w-[70%] mx-1'>


                                <input type='data'
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    placeholder='Date'
                                    className=' w-full border border-gray-200 rounded-lg p-2' />
                                <FaRegCalendarAlt className='absolute right-10 top-3 text-gray-300' />
                            </div>


                            <input type='time'
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                placeholder='Time'
                                className=' w-96 border border-gray-200 rounded-lg p-2 text-gray-400' />

                        </div>





                        <label className='text-xs mb-3 mx-2'>To</label>
                        <div className='flex w-full'>
                            <div className='flex relative w-[70%] mx-1'>


                                <input type='data'
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    placeholder='Date'
                                    className=' w-full border border-gray-200 rounded-lg p-2' />
                                <FaRegCalendarAlt className='absolute right-10 top-3 text-gray-300' />
                            </div>


                            <input type='time'
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                placeholder='Time'
                                className=' w-96 border border-gray-200 rounded-lg p-2 text-gray-400' />

                        </div>


                    </form>
                    <div className='flex justify-center items-center p-2 mt-3'>

                        <button onClick={()=>navigate("/Page15")} className='bg-black p-2 text-center rounded-full  text-white flex justify-center w-[90%] sm:w-[60%] md:w-[50%] lg:w-[50%] cursor-pointer'>
                            <span className='ml-auto text-center' >Confirm</span>
                            <div className='w-8 h-8 bg-white rounded-full  flex ml-auto justify-center relative '><span className='absolute top-2'><FaArrowRight className='text-sm text-stone-800' /></span></div>

                        </button>
                    </div>



                    
                </div>


            </div>

        </div>
    );
}

export default Requestservice
