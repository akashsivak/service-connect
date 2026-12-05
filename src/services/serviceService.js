  
import api from "./api";

  const getServices =()=>{
    return api.get("/services")
  };

  const getServiceById =(id)=>{
   return api.get(`/services/${id}`);
  }

  const createBooking = (data)=>{
    return api.post("/bookings",data);
  }

  const getBookings = ()=>{
    return  api.get("/bookings");
  }
  
  const getBookingsById=(id)=>{
    return api.get(`/bookings/${id}`);
  }


  const setFinalPrice=(id,finalPrice)=>{
    return api.patch(`/bookings/${id}/final-price`,{
      finalPrice
    })
  }

  const createPaymentOrder=(bookingId)=>
    api.post("/payment/create-order",{bookingId})
  
  const verifyPayment=(paymentData)=>
    api.post("/payment/verify",paymentData);



  export {getServices,getServiceById,createBooking,getBookings,getBookingsById,setFinalPrice,createPaymentOrder,verifyPayment}