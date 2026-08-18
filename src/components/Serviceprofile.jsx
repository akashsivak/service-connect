import React from 'react';
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';
import { BiSolidVideoRecording } from "react-icons/bi";
import { IoMdTime } from "react-icons/io";
import { MdPlumbing } from "react-icons/md";
import { FaRegImages } from "react-icons/fa";
import { PiImageSquareBold, PiImagesSquareBold } from "react-icons/pi";
import { TiVideo } from "react-icons/ti";
import { FaArrowRight } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

const Serviceprofile = () => {
    return (
        <div className='p-3'>
            <div className='flex justify-center w-full'>
            <div className=' justify w-full' >
            <img src={img2} className='w-full h-40'></img>
            </div>
            </div>



            <div className="flex bg-white rounded-xl  shadow-sm border mt-2 lg:w-[90%]]">
                <div>
                    <img
                        src={img1}
                        alt="electrician"
                        className="w-36 h-36 object-cover rounded-t-xl "
                    />
                </div>
                <div className='p-2'>


                    <div className='flex '>
                        <p className="text-xs text-orange-500">
                            3 km away
                        </p>
                        <div className='ml-auto text-xs'>
                            <span>4.2</span>
                            <span> |</span>
                            <span className='ml-1'>32 Reviews</span>
                        </div>

                    </div>

                    <h3 className="text-sm font-semibold mt-1">
                        William S. Cunningman
                    </h3>
                    <div>
                        <span className="font-semibold">Plumber</span>
                    </div>



                    <div className="flex items-center gap-3 text-xs text-gray-600 mt-3">

                        <div className='text-xs relative'>
                            <BiSolidVideoRecording className='absolute bottom-0.5  left-2 ' />
                            <span className='p-3 ml-2'>21 Videos & Images</span>
                        </div>
                        <span>|</span>
                        <div className='text-xs relative'>
                            <IoMdTime className='absolute bottom-0.5  mr-2 ' />
                            <span className='p-3  mt-1'> 2 Services list</span>
                        </div>

                    </div>

                </div>



            </div>
            <div className='mt-2 text-xs rounded-xl border border-gray-200'>
                <h1 className='font-semibold'>About</h1>
                <p className='text-gray-600'>Plumbing is any system that conveys fluids for a wide range of applications. Plumbing uses pipes, valves, plumbing fixtures, tanks, and other apparatuses to convey fluids.Heating and cooling (HVAC), waste removal, and potable water delivery are among the most common uses for plumbing, but it is not limited to these applications. The word derives from the Latin for lead, plumbum, as the first effective pipes used in the Roman era were lead pipes.Wooden pipes were used in London and elsewhere during the 16th and 17th centuries. The pipes were hollowed-out logs which were tapered at the end with a small hole in which the water would pass through. The multiple pipes were then sealed together with hot animal fat. Wooden pipes were used in Philadelphia, Boston, and Montreal in the 1800s. Built-up wooden tubes were widely used in the US during the 20th century.
                </p>
                <span><button>Read more</button></span>
            </div>



            <div className='mt-3  rounded-xl border border-gray-200'>
                <h1 className='text-xs font-semibold'>
                    Services
                </h1>
                <ul className='text-xs text-gray-500 mx-3'>
                    <li className='relative '><MdPlumbing className=' absolute top-1 -left-4' />
                        Fix water leakage and Clogged toilet
                    </li>
                    <li className='relative'><MdPlumbing className=' absolute top-1 -left-4' />
                        Water Tap, Washbasin, Sink, Toilet Installation and Repair
                    </li>
                    <li className='relative'><MdPlumbing className=' absolute top-1 -left-4' />
                        Water Tap, Washbasin, Sink, Toilet Installation and Repair
                    </li>
                </ul>
            </div>



            <label className='text-xs font-semibold mt-5'><h1>Images</h1></label>
            <div className='flex flex-wrap gap-5 mt-4 mx-2 w-full  '>
                <button><PiImageSquareBold size={40} className='text-gray-500' /></button>
                <button><PiImageSquareBold size={40} className='text-gray-500' /></button>
                <button><PiImageSquareBold size={40} className='text-gray-500' /></button> <button><PiImageSquareBold size={40} className='text-gray-500' /></button>
                <button><PiImageSquareBold size={40} className='text-gray-500' /></button>
                <button><PiImageSquareBold size={40} className='text-gray-500' /></button>


            </div>



            <label className='text-xs font-semibold mt-5'><h1>Videos</h1></label>
            <div className='flex flex-wrap gap-5 mt-4 mx-2 w-full  '>
                <button><TiVideo size={40} className='text-gray-500' /></button>
                <button><TiVideo size={40} className='text-gray-500' /></button>
                <button><TiVideo size={40} className='text-gray-500' /></button> <button><TiVideo size={40} className='text-gray-500' /></button>
                <button><TiVideo size={40} className='text-gray-500' /></button>
                <button><TiVideo size={40} className='text-gray-500' /></button>

            </div>

            <div className='flex justify-center items-center p-2 mt-3 '>

                <button className='bg-black p-2 text-center rounded-full  text-white flex justify-center w-[90%] sm:w-[60%] md:w-[50%] lg:w-[50%]'>
                    <span className='ml-auto text-center' >Book Service</span>
                    <div className='w-8 h-8 bg-white rounded-full  flex ml-auto justify-center relative '><span className='absolute top-2'><FaArrowRight className='text-sm text-stone-800' /></span></div>

                </button>
            </div>



            <div>
                <div className='flex text-xs justify-between'>
                    <h1 className='text-xs font-semibold'>Reviews </h1>
                    <span><button>See all</button></span>

                </div>
                <div className='flex  rounded-xl border border-gray-200'>
                    <div className='w-10 h-10 bg-slate-300 rounded-full overflow-hidden'>
                        <img src={img1} className='object-cover w-full h-full' />
                    </div>
                    <div className='mx-3 mt-2'>
                        <div className='flex justify-between'>
                            <h1 className='text-xs font-semibold'>Rohit Kumar</h1>
                            <span className='relative gap-2'>
                                <FaStar className='absolute top-1 right-7 ' />
                                4.5</span>
                        </div>
                        <p className='text-xs'>
                            Reviews are critical evaluations or assessments of products, services, books, movies, or events, shared to help others make informed decisions, often including ratings and opinions, and they serve as crucial feedback for both consumers and businesses to gauge quality and suggest improvements. They can be found on dedicated platforms (like Yelp, Google Maps), news sites, or blogs, and range from expert critiques to user-generated feedback, highlighting pros, cons, and overall value.

                        </p>
                        <div className='flex gap-5 text-xs relative'>

                            <span> <FaHeart className='absolute left-1 top-0.5' /></span>
                            <span>578</span>

                            <span>2 weeks</span>

                        </div>
                    </div>
                </div>


                <div className='flex  rounded-xl border border-gray-200'>
                    <div className='w-10 h-10 bg-slate-300 rounded-full overflow-hidden'>
                        <img src={img1} className='object-cover w-full h-full' />
                    </div>
                    <div className='mx-3 mt-2'>
                        <div className='flex justify-between'>
                            <h1 className='text-xs font-semibold'>Rohit Kumar</h1>
                            <span className='relative gap-2'>
                                <FaStar className='absolute top-1 right-7 ' />
                                4.5</span>
                        </div>
                        <p className='text-xs'>
                            Reviews are critical evaluations or assessments of products, services, books, movies, or events, shared to help others make informed decisions, often including ratings and opinions, and they serve as crucial feedback for both consumers and businesses to gauge quality and suggest improvements. They can be found on dedicated platforms (like Yelp, Google Maps), news sites, or blogs, and range from expert critiques to user-generated feedback, highlighting pros, cons, and overall value.

                        </p>
                        <div className='flex gap-5 text-xs relative'>

                            <span> <FaHeart className='absolute left-1 top-0.5' /></span>
                            <span>578</span>

                            <span>2 weeks</span>

                        </div>
                    </div>
                </div>
      </div>


      </div>


    )
}

export default Serviceprofile