import {
  Calendar,
  Clock,
  ArrowRight,
  X,
  AlertOctagon,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { setFinalPrice } from "../services/serviceService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function JobItem({ booking }) {


  console.log("BOOKING ID IN JOB ITEM:", booking?._id);
  console.log("Booking deatails",booking);
  const navigate = useNavigate();


  const queryClient = useQueryClient();

  const[finalPrice,setFinalPriceValue] = useState("");

  const{
    mutate,
    isPending,
  }=useMutation({
    mutationFn:()=>setFinalPrice(booking._id,Number(finalPrice)),
    
    onSuccess:()=>{
      queryClient.invalidateQueries({
        queryKey:["bookings"],
      });
      setFinalPriceValue("");
    },
    onError:(error)=>{
      console.error("Final price updated failed",error)
    },
  })
;


  return (
    <div className="w-full max-w-sm sm:max-w-md bg-white rounded-3xl shadow-lg border border-gray-100 flex overflow-hidden mt-4 mb-4">

      {/* Green side bar */}
      <div className="w-3 sm:w-4 bg-green-800 shrink-0" />

      <div className="flex-1 p-4 sm:p-6 relative">

        {/* Header */}
        <div className="flex justify-between items-start gap-2">

          <div className="flex flex-wrap items-center gap-2">

            <h2 className="text-lg sm:text-2xl font-bold text-slate-600">
              {booking?.title}
            </h2>

            <button className="text-slate-400 text-sm hover:underline font-medium">
              View
            </button>

          </div>

          <button className="text-slate-300 hover:text-slate-500">
            <X
              className="w-5 h-5 sm:w-6 sm:h-6"
              strokeWidth={2.5}
            />
          </button>

        </div>

        {/* Customer */}
        <div className="flex items-center gap-3 mt-4 mb-3">
           
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-indigo-200" />

          <span className="text-base sm:text-xl text-slate-400 font-medium">
            {booking?.customer?.name}
          </span>

        </div>



        {/* Service */}
<p className="text-slate-400 text-sm sm:text-lg mb-4 font-medium">
  Service: {booking?.service?.name}
</p>

        {/* Status */}
        <p className="text-slate-400 text-sm sm:text-lg mb-4 font-medium">
          {booking?.status}
        </p>

        {/* Date & Time */}
        <div className="flex flex-col sm:grid sm:grid-cols-2 gap-2 sm:gap-4 mb-4">

          <div className="flex items-center gap-2">

            <Calendar className="text-orange-500 w-4 h-4 sm:w-5 sm:h-5" />

            <span className="text-slate-400 text-sm sm:text-lg">
              {booking?.fromDate}
            </span>

          </div>

          <div className="flex items-center gap-2">

            <Clock className="text-amber-400 w-4 h-4 sm:w-5 sm:h-5" />

            <span className="text-slate-400 text-sm sm:text-lg">
              {booking?.fromTime}-{booking?.toTime}
            </span>

          </div>

        </div>

        {/* Amount & Requirements */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">

          <div className="text-slate-400 text-base sm:text-xl font-medium">
           Price: ₹{booking?.service?.priceMin} - ₹{booking?.service?.priceMax}
          </div>

        
          <div className="flex items-center gap-2">

            <input type="number"
         placeholder="Enter final price"
         value={finalPrice}
         onChange={(e)=>setFinalPriceValue(e.target.value)}
         className="border border-gray-300 rounded-lg px-3 py-2 w-full"
         />

         <button onClick={mutate}
         disabled={isPending||!finalPrice}
         className="bg-green-700 hover:bg-green-800 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg"
         >
 
         {isPending ? "Setting price..." : "Set price"}

         </button>

            <AlertOctagon
              className="text-red-600 w-6 h-6 sm:w-8 sm:h-8"
              strokeWidth={2.5}
            />

            <span className="text-red-500 text-xs sm:text-sm font-semibold leading-tight">
              Additional <br className="hidden sm:block" />
              Requirements
            </span>

          </div>

        </div>

        {/* Payment button */}
      <button
  onClick={() => {
    console.log("PAYMENT BUTTON BOOKING ID:", booking._id);
    navigate(`/Page21/${booking._id}`);
  }}
  className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-5 rounded-full flex items-center justify-between transition"
>

          <span className="flex-1 text-center text-sm sm:text-md">
            Complete Payment
          </span>

          <span className="bg-white rounded-full p-1 ml-2">

            <ArrowRight className="text-green-700 w-4 h-4 sm:w-5 sm:h-5" />

          </span>

        </button>

      </div>
    </div>
  );
}