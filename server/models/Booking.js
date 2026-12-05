const mongoose = require("mongoose");


const BookingSchema = new mongoose.Schema({
    customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    service:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Service",
        required:true
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    fromDate:{
        type:Date,
        required:true,
    },
    fromTime:{
        type:String,
        required:true
    },
    endDate:{
        type:Date,
        required:true
    },
    toTime:{
        type:String,
        required:true
    },
     finalPrice:{
      type:Number,

     },
     paymentStatus:{
    type:String,
    enum:["Pending","Paid"],
    default:"Pending",
     },
     razorpayOrderId:{
        type:"String",
     },
     razorpayPaymentId:{
        type:"String"
     },
    status:{
        type:String,
        enum:["Ongoing","Completed"],
        default:"Ongoing"
    }
});


module.exports = mongoose.model("Booking",BookingSchema);