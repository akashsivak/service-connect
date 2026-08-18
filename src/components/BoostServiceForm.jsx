import React, {  } from "react";

export default function BoostServiceForm() {
  


 
  return (
    <div>
     
        {/* Profile Section */}
          <div className="max-w-full mx-auto px-4 sm:px-6 md:px-18 lg:px-30 space-y-4">
             <div className=" mx-auto px-2 py-2 mb-2 mt-5 space-y-1">
        <div className="flex justify-start items-center gap-8 mb-4">
          <img
            src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=100"
            alt="Service"
            className="w-14 h-14 rounded-full object-cover border border-gray-400"
          />
          <div>
            <h2 className="text-lg font-semibold text-gray-900 lg:text-xl">
              House Electrical
            </h2>
          </div>
        </div>

        {/* Schedule */}
       
          <p className="text-gray-800 font-semibold mb-2 -mt-8 lg:font-bold">Schedule</p>

          {/* From Section */}
          <div>
            <p className="text-sm text-gray-600 mb-1 lg:text-md">From</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-white border rounded-md px-3 py-2 flex flex-col justify-between text-sm">
                 <label className="text-[10px] text-gray-500 leading-none lg:text-[15px] ">
                        Date
                      </label>
                <input
                  type="date"
                  defaultValue="2020-12-12"
                  className="outline-none w-full bg-transparent"
                />
              </div>
              <div className="bg-white border rounded-md px-3 py-2 flex flex-col text-sm w-36">
                 <label className="text-[10px] text-gray-500 leading-none lg:text-[15px] ">
                        Time
                      </label>
                <input
                  type="time"
                  defaultValue="12:00"
                  className="outline-none w-full bg-transparent"
                />
                
              </div>
            </div>
          </div>

          {/* To Section */}
          <div className="mt-3">
            <p className="text-sm text-gray-600 mb-1 lg:text-md">To</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-white border rounded-md px-3 py-2 flex flex-col justify-between text-sm">
                 <label className="text-[10px] text-gray-500 leading-none lg:text-[15px]">
                        Date
                      </label>
                <input
                  type="date"
                  defaultValue="2020-12-12"
                  className="outline-none w-full bg-transparent"
                />
              </div>
              <div className="bg-white border rounded-md px-3 py-2 flex flex-col text-sm w-36">
                <label className="text-[10px] text-gray-500 leading-none lg:text-[15px]">
                        Time
                      </label>
                <input
                  type="time"
                  defaultValue="12:00"
                  className="outline-none w-full bg-transparent"
                />
            
              </div>
            </div>
         
       

        {/* Target Area */}
        <div>
          <p className="text-gray-800 font-semibold mb-2 lg:text-md">Target Area</p>
          <select className="w-full border rounded-md px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-gray-700 lg:text-md">
            <option>upto 5 km radius</option>
            <option>upto 10 km radius</option>
            <option>upto 25 km radius</option>
          </select>
        

        {/* Summary */}
        <div className="text-sm space-y-1 lg:text-md ">
          <p className="text-gray-800 ">
            <strong>Total number of Days:</strong> 30
          </p>
          <p className="text-gray-800 ">
            <strong>Estimated Price:</strong> Rs 350/-
          </p>
        </div>
         </div>
         </div>
          </div>

        {/* Confirm Button */}
         <div className=" w-[90%] sm:w-[60%] md:w-[50%] lg:W-[50%] mx-auto px-2 py-2  ">
        <button className="w-full bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition">
          Confirm and Pay
        </button>
      </div>
    </div>
    </div>
  );
}