import React from 'react';
import img1 from '../assets/img1.jpg';
import { useState } from "react";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import { BsGenderFemale } from 'react-icons/bs';
import { FaEdit, FaChevronDown } from "react-icons/fa";

const Form = () => {
    const [name, setName] = useState("");
    const [addr, setAdd] = useState("");
    const [dob, setDob] = useState("");
    const [honame, sethoname] = useState("");
    const [landmark, setLand] = useState("");
    const [district, setDis] = useState("");
    const [pincode, setPin] = useState("");
    const [state, setState] = useState("");
    const [gender, setGender] = useState("");
    const [tel, setTel] = useState("");
    return (

        // <div className=" flex items-center justify-center bg-gray-200">
        <div className=' flex justify-center bg-gray-200 '>
            <div className="bg-gray-200 p-2 md:m-5 lg:m-8 sm:m-2 w-[70%] flex flex-col items-center">


                <div className='w-24 h-24 rounded-full flex justify-center mb-2 relative'>
                    <img src={img1} className=' w-full object-cover rounded-full'></img>
                    <button>
                     <FaEdit className="text-gray-600 text-sm absolute bottom-2 right-1" /></button>
                </div>


                <div className='flex flex-col w-full '>


                    <form className='flex flex-col space-y-3  '>
                        <input type="text" placeholder="Name" value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none bg-gray-500 text-white  " />


                        <input type="text" placeholder="Address" value={addr}
                            onChange={(e) => setAdd(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none  bg-gray-500 text-white" />




                        <div className="flex flex-col ">

                            <div className="flex justify-start gap-3 w-full">
                                <input type="date"
                                    value={dob} onChange={(e) => setDob(e.target.value)} className="px-3 py-2 rounded-lg w-full border border-gray-300  bg-gray-500 text-gray-100">
                                </input>
                            </div>
                        </div>



                        <div className="relative w-full">
                            {/* Icon */}
                            <MdOutlineMailOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                            {/* Input */}
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none bg-gray-500"
                            />


                        </div>



                        <input type="text" placeholder="Telphone no" value={tel}
                            onChange={(e) => setTel(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none bg-gray-500" />




                        <div className="flex flex-col  w-full">

                            <select
                                value={gender}
                                onchange={(e) => setGender(e.target.value)}

                                className=" rounded-lg px-3  border border-gray-300 py-2  text-gray-400 outline-none bg-gray-500" >

                                <option value='Male'>Male</option>
                                <option value='Female'>Female</option>


                            </select>
                        </div>


                        <input type="text" placeholder="House name" value={honame}
                            onChange={(e) => sethoname(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none bg-gray-500 text-white" />


                        <input type="text" placeholder="Land mark" value={landmark}
                            onChange={(e) => setLand(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none bg-gray-500"/>


                        <input type="text" placeholder="District" value={district}
                            onChange={(e) => setDis(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none bg-gray-500"/>


                        <input type="text" placeholder="Pincode" value={pincode}
                            onChange={(e) => setPin(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none bg-gray-500"/>


                        <input type="text" placeholder="State" value={state}
                            onChange={(e) => setState(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 outline-none bg-gray-500"/>



                     <div className='flex justify-center items-center p-2'>
                             
                                 <button className='bg-black p-2 text-center rounded-full  text-white flex justify-center w-[90%] sm:w-[60%] md:w-[50%] lg:w-[50%]'>
                                                 <span className='ml-auto text-center' >Sign in</span>
                                                 <div className='w-8 h-8 bg-white rounded-full  flex ml-auto justify-center relative '><span className='absolute top-2'><FaArrowRight className='text-sm text-stone-800' /></span></div>
                             
                                             </button>
                                             </div>







                    </form>
                </div>



            </div>
        </div>
    )
}

export default Form
