const Booking = require("../models/Booking");
const User = require("../models/User");
const createBooking = async (req,res)=>{
    
    try{
         const{service,title,description,fromDate,fromTime,endDate,toTime} = req.body; 

        const booking = await Booking.create({
        customer:req.user.userId,
        service,
        title,
        description,
        fromDate,
        fromTime,
        endDate,
        toTime
      });

      return res.status(201).json({
        message:"Booking Created Successfully",
        booking
      })
    }catch(error){
      console.error(error)
      return res.status(500).json({
        message:"Internal Server Error"
      })
    }
  
}


const getBookings = async(req,res)=>{

  try{
 
  const user = await User.findById(req.user.userId);
 
  const bookings = await Booking.find({
    customer:req.user.userId
  })
 
  .populate("customer","name email")
  .populate("service","name priceMin priceMax");
  
  return res.status(200).json({
    bookings
  })
  }catch(error){
    console.error(error)
    return res.status(500).json({
      message:"Internal Server Error"
    })
  }
}

 
const getBookingsById = async(req,res)=>{
   
  try{
    console.log("🔥🔥 GET BOOKING BY ID CONTROLLER HIT 🔥🔥");
    console.log("Booking id",req.params.id);
    console.log("Customer id",req.user.userId);

const booking = await Booking.findOne({
    _id:req.params.id,
    customer:req.user.userId

  })
  
   .populate("customer","name email")
   .populate("service","name priceMin priceMax");
    


   
   if(!booking){
    return res.status(404).json({
      message:"Booking not found"
    });
   }
   
   return res.status(200).json({
    booking
   })


  }catch(error){
   console.error(error)
   
   return res.status(500).json({
    message:"Internal Server Error"
   })

  }
}

const setFinalPrice = async(req,res)=>{
  try{
      console.log("🔥 SET FINAL PRICE CONTROLLER HIT");
    console.log("BOOKING ID:", req.params.id);
    console.log("REQUEST BODY:", req.body);
    console.log("FINAL PRICE RECEIVED:", req.body.finalPrice);
    const{finalPrice} = req.body;
    
    const booking = await Booking.findById(req.params.id)
    .populate("service");

    console.log("SERVICE FOUND:", booking?.service);
console.log("SERVICE PROVIDER:", booking?.service?.provider);

    if(!booking){
      return res.status(404).json({
        success:false,
        message:"Booking not found"
      })
    }

    if(
      booking.service.provider.toString()  !== req.user.userId
    ){
      return res.status(403).json({
        success:false,
        message:"You are not authorized to set the price for this booking"
      });
    }

    booking.finalPrice = finalPrice;

    await booking.save();

    console.log("🔥 FINAL PRICE SAVED TO BOOKING:", booking.finalPrice);

    return res.status(200).json({
      success:true,
      message:"Final price updated successfully",
      booking
    })

  }catch(error){
    console.error(error);

    return res.status(500).json({
      success:false,
      message:"Internal Server Error"
    })

  }
}



const completeBooking = async(req,res)=>{
  try{

    const booking = await Booking.findById(req.params.id)
    .populate("service");

 console.log("Received booking ID:", req.params.id);
console.log("Booking found:", booking);
console.log("Service:", booking?.service);
console.log("Provider ID:", booking?.service?.provider);
console.log("Logged-in user ID:", req.user.userId);
    if(!booking){
      return res.status(404).json({
        success:false,
        message:"Booking not found"
      });
    }


    //provider assigned to service can complete the booking


    if (
  !booking.service ||
  !booking.service.provider ||
  booking.service.provider.toString() !== req.user.userId
) {
  return res.status(403).json({
    success: false,
    message: "You are not authorized to complete this booking",
  });
}

    //Require payment before marking the payment as completed


    if(booking.paymentStatus !== "Paid"){
      return res.status(400).json({
        success:false,
        message:"Booking must be paid before completion"
      });
    }


    if(booking.status ==="Completed"){
      return res.status(403).json({
        success:false,
        message:"Booking is already paid"
      })
    }


    booking.status="Completed";
    await booking.save();


    return res.status(200).json({
      success:true,
      message:"Booking marked as completed",
      booking
    });

  }catch(error){
    console.error("Complete error booking",error);


    return res.status(500).json({
      success:false,
      message:"Internal server error"
    })
  }
}




module.exports = {createBooking,getBookings,getBookingsById,setFinalPrice,completeBooking}