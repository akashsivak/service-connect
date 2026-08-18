import { useState } from "react";
import JobItem from "./JobItem";

export default function JobList() {
  const [active, setActive] = useState("ongoing");

  return (
    
    <div className="min-h-screen w-full bg-gray-50 flex flex-col items-center justify-start p-2 sm:p-4 md:p-8 py-8 px-4">
      <div className="bg-[#766E6D] p-1 rounded-full w-full max-w-xs sm:max-w-sm inline-flex mb-6">
      
      {/* Ongoing */}
      <button
        onClick={() => setActive("ongoing")}
        className={`flex-1 py-2 rounded-full text-sm font-bold transition 
          ${active === "ongoing" 
            ? "bg-white text-purple-900 shadow" 
            : "text-white"
          }`}
      >
        Ongoing
      </button>

      {/* Completed */}
      <button
        onClick={() => setActive("completed")}
        className={`flex-1 py-2 rounded-full text-md font-bold transition 
          ${active === "completed" 
            ? "bg-white text-purple-900 shadow" 
            : "text-white"
          }`}
      >
        Completed
      </button>
    </div>
    <div className="grid grid-cols-1 gap-4 mt-4 lg:grid-cols-2 lg:grid-rows-2">
    <JobItem />
    <JobItem /> 
    <JobItem />
    <JobItem />
    </div>  
  </div>
  
  );
}