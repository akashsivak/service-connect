import React, { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { getBookingsById,createPaymentOrder,verifyPayment } from '../services/serviceService';
import { useQuery,useMutation } from '@tanstack/react-query';
import { Currency } from 'lucide-react';
// import CourseItem from './CourseItem28' 
function PaymentSelection({ 
  bookingId,
}) {
  console.log("Booking Id in payment",bookingId);
  const [selectedPayment, setSelectedPayment] = useState(null);
     const paymentMethods = [
    { id: 'paypal', name: 'Paypal' },
    { id: 'googlepay', name: 'Google Pay' },
  ];
  const{
    data,
    isLoading,
    isError
  }=useQuery({
    queryKey:["booking",bookingId],
    queryFn:()=>getBookingsById(bookingId),
    enabled:!!bookingId,
  })
const navigate = useNavigate();
const booking = data?.data?.booking;
 
 
// const createPaymentOrder = async(bookingId)=>{
   
// const response = await fetch(
//     "http://localhost:5000/api/payment/create-order",
//     {
//       method:"POST",
//       headers:{
//         "Content-Type":"application/json",
//       },
//       body:JSON.stringify({
//         bookingId
//       }),
//     }
// );


// const data = await response.json();

// if(!data.success){
//   throw new Error("unable to create payment");
// }

// return data;
// }




// const verifyPayment = async(paymentData)=>{

//   const response = await fetch(
//       "http://localhost:5000/api/payment/verify",
//       {
//         method:"POST",
//         headers:{
//           "Content-Type":"application/json",
//         },
//         body:JSON.stringify(paymentData),
//       }
//   );

//   const data = await response.json();

//   if(!data.success){
//     throw new Error("Payment verification failed");
//   }

//   return data;

// }

const{
  mutate,
  isPending,
}=useMutation({
  mutationFn:(bookingId)=> createPaymentOrder(bookingId),

 
  onSuccess:(data)=>{
    console.log("Razorpay order created",data);
  
    const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        
        amount:data.data.order.amount,
        currency:data.data.order.currency,

        name:"Service Connect",
        description:booking?.service?.name,


        order_id:data.data.order.id,

        handler: async function(response){
          console.log("PAYMENT SUCCESS",response);

   
   const paymentData = {
    razorpay_payment_id: response.razorpay_payment_id,
    razorpay_order_id: response.razorpay_order_id,
    razorpay_signature:response.razorpay_signature
  };


    console.log("🔥 DATA GOING TO PAGE23:", paymentData);

    const verification = await verifyPayment(paymentData);

    console.log("Payment verification", verification.data);

    if(verification.data.success){
      navigate(`/page23/${bookingId}`,{
        state:{
          paymentId:response.razorpay_payment_id,
          orderId:response.razorpay_order_id,
        },
      })
    }  
        },

        modal:{
          ondismiss:function(){
            console.log("Razorpay checkout closed by user")
          },
        },

        prefill:{
          name:booking?.customer?.name,
          email:booking?.customer?.email,
        },
        theme:{
          color:"#1d1f2a",
        },
    };

    const razorpay = new window.Razorpay(options);

    razorpay.open();
  },


  onError:(error)=>{
    console.log("Payment Order Error",error);
    
  }
})




  return (
    <div className="flex flex-col min-h-[400px] px-4 py-8  relative gap-4">
      {/* Course Item */}
      {/* <CourseItem 
        category="Graphic Design" 
        title="Setup your Graphic Design.." 
      /> */}

     {isLoading ? (
      <p>Loading Booking</p>
     ):isError ?(
      <p>Unable to Load Booking</p>
     ):(
      <div>
      
       <h2 className='font-medium'>
        {booking?.title}
        </h2>
      
      <p className='text-gray-900 mt-1'>
       Service: {booking?.service?.name}
      </p>

       <p className='text-gray-900 mt-1 font-bold'>
       Customer: {booking?.customer?.name}
      </p>

      <p className='text-gray-700 mt-2 font-semibold'>
        Price: ₹{booking?.service?.priceMin}- ₹{booking?.service?.priceMax}
      </p>


      </div>
     

     )}
    

      {/* Title */}
      <h2 className="text-gray-500 text-sm font-medium mb-2">
        Select the Payment Methods you Want to Use
      </h2>

      {/* Payment Method Cards */}
      <div className="flex flex-col gap-3">
        {paymentMethods.map((method) => (
          <div
            key={method.id}
            onClick={() => setSelectedPayment(method.id)}
            className={`
              flex items-center justify-between 
              bg-white rounded-[16px] px-6 py-4 
              cursor-pointer transition-all duration-200
              border-2
              ${selectedPayment === method.id 
                ? 'border-[#1d1f2a] shadow-md' 
                : 'border-transparent shadow-sm hover:shadow-md'}
            `}
          >
            <span className="text-[#1d1f2a] text-base font-medium">
              {method.name}
            </span>
            
            {/* Radio Circle */}
            <div className={`
              w-6 h-6 rounded-full border-2 
              flex items-center justify-center
              transition-all duration-200
              ${selectedPayment === method.id 
                ? 'border-[#1d1f2a] bg-[#1d1f2a]' 
                : 'border-gray-300 bg-white'}
            `}>
              {selectedPayment === method.id && (
                <div className="w-2 h-2 rounded-full bg-white" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Spacer to push buttons to bottom */}
      <div className="flex-1 min-h-[150px]" />

      {/* Bottom Section - Add Button + Enroll Button */}
      <div className="flex flex-col items-end gap-4">
        {/* Floating Add Button */}
        <button
          onClick={()=>navigate('/page22')}
          className="w-14 h-14 rounded-full bg-black flex items-center justify-center shadow-lg transition-colors"
        >
          <svg 
            className="w-6 h-6 text-white" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 4v16m8-8H4" 
            />
          </svg>
        </button>

        {/* Enroll Course Button */}
        <button
          onClick={()=>mutate(bookingId)}
          disabled={!selectedPayment ||isPending}
        
          className={`
            w-full py-4 rounded-full 
            flex items-center justify-center
            text-white text-base font-semibold
            transition-all duration-200
            relative
            ${selectedPayment 
              ? 'bg-[#1d1f2a] hover:bg-[#2a2d3a]' 
              : 'bg-[#1d1f2a] opacity-90'}
          `}
          
        >
           {isPending ? "Creating Payment...": "Complete Payment"}
          
          
          {/* Arrow Circle - positioned at end */}
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center absolute right-4">
            <svg 
              className="w-4 h-4 text-black" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M14 5l7 7m0 0l-7 7m7-7H3" 
              />
            </svg>
          </div>
        </button>
      </div>
    </div>
  )

}

export default PaymentSelection