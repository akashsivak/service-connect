import { useState,useEffect } from "react";
import JobItem from "./JobItem";
import { getBookings } from "../services/serviceService";

export default function JobList() {
    console.log("🔥 JOBLIST COMPONENT RENDERED");
  const [active, setActive] = useState("ongoing");
  const [bookings,setBookings] = useState([])
   
  useEffect(()=>{
    
    const fetchBookings = async()=>{
    try{
      const response = await getBookings();
console.log("BOOKINGS FROM FRONTEND:", response.data.bookings);
      setBookings(response.data.bookings)
    }catch(error){
      console.error(error)
    }

  }
  
  fetchBookings();
  },[])


  



  console.log("active jobs",active)
  console.log("Booking statuses:",bookings.map((booking)=>booking.status));
  return (

    <>
    
    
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
  
  

      {bookings
      .filter(
        (booking)=>
          booking.status?.toLowerCase() === active.toLowerCase())
      .map((booking)=>(
        <JobItem key={booking._id} booking={booking} />
      ))}
   
   
    </div>  
  </div>
  </>
  
  );
}