import { useState } from "react";
import ServiceItem from "../components/ServiceItem";
import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../services/serviceService";
import { useNavigate } from "react-router-dom";

export default function ServiceList() {
  const [activeTab, setActiveTab] = useState("Ongoing");
  const navigate = useNavigate();


  const handleServiceClick = (booking)=>{
    console.log("Card Clicked",booking);
    navigate("/Page32",{
      state:{booking},
    });
  };


  const{
    data,
    isLoading,
    isError
  }=useQuery({
    queryKey:["bookings"],
    queryFn:async()=>{
      const response = await getBookings();
      console.log("Bookings api response",response.data)
      return response.data.bookings;
    },
  });

  const bookings = data ?? []

  console.log("Booking statuses",bookings.map((booking)=>booking.status))


  const filteredBookings = bookings.filter(
    (booking)=> booking.status === activeTab
  );


  console.log("Active tab",activeTab);
  console.log("Filtered Bokings",filteredBookings.length)

  if(isLoading){
    return <p className="px-4 py-6">Loading yoru services</p>
  }

  if(isError){
    return <p className="px-4 py-6">Unable to fetch services</p>
  }

  return (
    <div className="space-y-4 px-3">
      {/* Toggle Buttons */}
      <div className="flex justify-center gap-2 bg-gray-300 rounded-full p-1 w-full">
      {["Ongoing","Completed"].map((tab)=>(

      <button
      key={tab}
      onClick={()=> setActiveTab(tab)}
      className={`pb-2 font-medium flex justify-center text-center${
        activeTab === tab ?
        "border-b-2 border-orange-500 text-orange-500":
        "text-gray-500"
      }`}
      >
        {tab}
      </button>
      ))}
      </div>

      {filteredBookings.length === 0 ? (
       <p className="text-center py-6 text-gray-500">
        No {activeTab.toLowerCase()} services found
       </p>
      ):(
        filteredBookings.map((booking)=>(
          <ServiceItem 
          key={booking._id}
          category={booking.service?.name ?? "Service"}
          title={booking.title??booking.service?.name ?? "Service booking"}
          rating={booking.service?.rating}
          onClick={()=>handleServiceClick(booking)}
          
          />
        ))
      )}

     
    </div>
  );
}
