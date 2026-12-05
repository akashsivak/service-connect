import React,{useEffect,useState} from "react";
import { useNavigate } from "react-router-dom";
import { getBookingsById } from "../services/serviceService";

const EReceipt = ({bookingId,paymentId,orderId}) => {




    console.log("BOOKING ID IN ERECEIPT:", bookingId);

const [booking,setBooking] = useState();
const [loading,setLoading] = useState();

useEffect(()=>{
  
    const fetchBooking = async()=>{
      try{
    
      const response = await getBookingsById(bookingId);
     

     setBooking(response.data.booking);
     setLoading(false);
    } catch (error){
      console.log("Error in fetching service",error)
      setLoading(false);
    }
  };
  
  if(bookingId){
    fetchBooking();
  }

},[bookingId])

  const data = {
    name: booking?.customer?.name,
    email: booking?.customer?.email,
    service: booking?.service?.name,
    price: `₹${booking?.finalPrice}`,
    date: booking?.fromDate,
    status: "Paid",
      barcodes: ["25234567", "28646345"],
    transactionId:paymentId,
    orderId:orderId,
   
  };

  const mergedCode = data.barcodes.join("");
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto overflow-hidden ">
      {/* Body */}
      <div className="px-4 sm:px-4 py-8 sm:py-8">
        {/* Single merged barcode */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex flex-wrap items-end gap-[2px] justify-center">
            {mergedCode.split("").map((ch, i) => (
              <span
                key={i}
                className={`bg-black ${
                  parseInt(ch) % 2 === 0 ? "w-[2px] sm:w-[3px]" : "w-[1.5px] sm:w-[2px]"
                } ${i % 3 === 0 ? "h-10 sm:h-14" : "h-8 sm:h-12"} block`}
              />
            ))}
          </div>
          <span className="text-[10px] sm:text-xs md:text-sm tracking-widest text-gray-600 break-all text-center">
            {mergedCode}
          </span>
        </div>

        {/* Details */}
        <div className="mt-5 space-y-3">
          {[
  ["Name", data.name],
  ["Email ID", data.email],
  ["Service", data.service],
  ["Price", data.price],
  ["Date", data.date],
  ["Transaction Id",data.transactionId],
  ["Order Id",data.orderId]
].map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col sm:flex-row sm:justify-between text-xs sm:text-sm md:text-base"
            >
              <span className="font-bold text-gray-700">{label}</span>
              <span className="text-gray-900 break-words">{value}</span>
            </div>
          ))}

          {/* Status as Button */}
          <div className="flex flex-col sm:flex-row sm:justify-between text-xs sm:text-sm md:text-base">
            <span className="font-bold text-gray-700">Status</span>
            <button
              onClick={() => navigate('/page25')}
              className="bg-green-500 hover:bg-green-500 text-white font-semibold px-4 py-1 rounded shadow-md transition duration-200"
            >
              {data.status}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EReceipt;
