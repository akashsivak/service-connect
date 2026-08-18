import React from 'react';
import { IoLocationSharp } from "react-icons/io5";
import { useState } from 'react';
import { MdModeEdit } from "react-icons/md";
import img2 from "../assets/img2.jpg";
import Cakecompocard from './Cakecompocard';
import { useNavigate } from 'react-router-dom';
  
const Cakecompo = () => {
  const navigate = useNavigate();
        const [name, setName] = useState("");
        const [button, setButt] = useState("")
          const [activeFilter, setActiveFilter] = useState("Near By");
            const filters = ["Near By", "10 KM", "All"];
             const [activeCategory, setActiveCategory] = useState("All");
    const Category = ["All", "Plumbing", "Electrical", "Cleaning", "Repair"]
    const services = [
        {
          
            id: 1,
            category: "3km away",
            title: "Tomas",
            price: "₹100–200",
            rating: 4.2,
            reviews: "7830 Reviews",
            onclick: ()=> navigate("/Page13"),
            image: img2,
        },
        {
            id: 2,
            category: "4km away",
            title: "Hary",
            price: "₹100–200",
            rating: 4.1,
            reviews: "1200 Reviews",
            image: img2,
        },
        {
            id: 3,
            category: "5km away",
            title: "Sajan",
            price: "₹100–200",
            rating: 4.1,
            reviews: "1200 Reviews",
            image: img2,
        },
    ];
  return (
    <div className='p-3' >
        <div className='flex flex-col items-center gap-5'>


            <div className='flex justify-center relative w-[80%]'>
                <IoLocationSharp className='absolute left-1 top-3 items-center '/>
              < input type="text"  placeholder="[location name]" value={name}
                            onChange={(e) => setName(e.target.value)}
                            className=" mx-1 w-full  rounded-lg px-5 py-2 outline-none text-black"/>

               <MdModeEdit className='absolute right-7 top-3 items-center'/>
            </div>

            <button onClick={()=>navigate("/Page13")} className='text-xs bg-gray-800 text-white rounded-full w-[80%] p-2'>Open Request(Request to Random Account)

            </button>



              <div className="flex gap-2 border border-black rounded-full mt-3 w-[80%]">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setActiveFilter(item)}
            className={`px-4 py-1 rounded-full text-xs border w-[40%]
              ${
                activeFilter === item
                  ? "bg-black text-white"
                  : "bg-white text-gray-600"
              }`}
          >
            {item}
          </button>
        ))}
      </div>



  <div className="flex gap-4 flex-col  w-full">
                {services.map((item) => (
                    <Cakecompocard key={item.id} data={item}/>
                ))}
            </div>


        </div>
    </div>
  )
}

export default Cakecompo