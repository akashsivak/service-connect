import React from 'react'
import { useNavigate } from 'react-router-dom';
import { ArrowRightCircle } from 'lucide-react';

const AlertModal = ({bookingId,paymentId,orderId}) => {

    console.log("BOOKING ID IN ALERT MODAL:", bookingId);
  console.log("PAYMENT ID IN ALERT MODAL:", paymentId);
  console.log("ORDER ID IN ALERT MODAL:", orderId);
 
  console.log("Booking id in alert modal",bookingId);
  console.log("TYPE:", typeof bookingId);

  const navigate = useNavigate();
  return (
   
    <>
    {/* 9 Alert modal*/}
    <div className='fixed inset-0 bg-black flex justify-center items-center'>
     
     <div className='bg-white rounded-2xl w-full max-w-xs sm:max-w-sm mx-5  p-6 mb-4 shadow-2xl flex flex-col items-center justify-center gap-4 '>
        <img src="/congrt.png" alt="" />

        <h2 className='text-black flex justify-center font-bold'>Congratulations</h2>

        <span className='text-sm  text-center text-gray-600 max-w-xs mx-auto'>Your Payment has been successfully.Purchase a new course</span>
 <h2  
          className='text-green-500 font-semi underline  px-4 py-2  text-center'
        >
          Watch the Course
        </h2>
        <button onClick={() => navigate(`/page24/${bookingId}`,{
          state:{
            paymentId,
            orderId
          }
        })} 
          className='bg-black text-white font-semibold px-4 py-2 rounded-full shadow-md transition duration-200 w-full flex items-center justify-between '
          >
          E‑Receipt  <ArrowRightCircle  />
        </button>

     </div>

    </div>
    </>
  )
}

export default AlertModal