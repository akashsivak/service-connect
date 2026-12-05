const Razorpay = require("razorpay");
const crypto = require("crypto");
const Booking = require("../models/Booking");
const razorpay = new Razorpay({
 
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,

});

const createOrder = async (req,res)=>{
    try{
        
          console.log("🔥 PAYMENT REQUEST BODY:", req.body);

        const {bookingId} = req.body;
        console.log("Booking id recieved in payment🔥",bookingId);

        const booking = await Booking.findOne({
            _id:bookingId,
            customer:req.user.userId
        })
        console.log("🔥 BOOKING FOUND FOR PAYMENT:", booking);
     
        if(!booking){
            return res.status(404).json({
                success:false,
                message:"Booking not found"
            })
        }

        if(booking.paymentStatus === "Paid"){
            return res.status(400).json({
                succcess:false,
                message:"This boooking has been already paid"
            })
        }


        if(booking.finalPrice ==null || booking.finalPrice <=0){
            return res.status(400).json({
                success:false,
                message:"Final price has not been set for this booking"
            });
        }

        const options={
        amount:Math.round(booking.finalPrice*100),
        currency:"INR",
        receipt:`receipt_${Date.now()}`,
        notes:{
        bookingId:booking._id.toString()
        }
        };

        const order = await razorpay.orders.create(options);

        booking.razorpayOrderId = order.id;
        await booking.save();

        console.log("Razor Pay Amount",order.amount);

        return res.status(200).json({
            success:true,
            order,
        });
    }catch(error){
        console.error("Razor pay order error",error);

            return res.status(500).json({
                success:false,
                message:"Unable to create Razor pay order",
            });
    }
    };

    const verifyPayment = async(req,res)=>{
        try{

            const{
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature
            } = req.body;


            console.log("verifybody",req.body)

            const order = await razorpay.orders.fetch(razorpay_order_id);

            const bookingId = order.notes?.bookingId;

            if(!bookingId){
                return res.status(400).json({
                    success:false,
                    message:"Booking id not found in razorpay"
                });
            }


            const booking = await Booking.findOne({
                _id:bookingId,
                customer:req.user.userId,
            })


            if(!booking){
                return res.status(404).json({
                    success:false,
                    message:"Booking not found"
                });
            }


            if(booking.paymentStatus === "Paid"){
                return res.status(400).json({
                    success:false,
                    message:"This booking has already been paid"
                })
            }

            if(booking.razorpayOrderId !== razorpay_order_id){
                return res.status(400).json({
                    success:false,
                    message:"The razorpay order doesnot match this booking"
                });
            }


            const body = razorpay_order_id + "|" + razorpay_payment_id;

            const expectedSignature = crypto
            .createHmac("sha256",process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest("hex")

       
            if(expectedSignature!==razorpay_signature){
                return res.status(400).json({
                    success:false,
                    message:"Payment verification failed"
                })
            }


            const payment = await razorpay.payments.fetch(razorpay_payment_id);

            if(
                payment.order_id !== razorpay_order_id||
                payment.status !== "captured"||
                payment.amount !== order.amount||
                order.amount !== Math.round(booking.finalPrice * 100) ||
                payment.currency !== order.currency
            
            ){
                return res.status(400).json({
                    success:false,
                    message:"Payment is not successfully captured or doesnot match the order"
                })
            }

            booking.paymentStatus = "Paid";
            booking.razorpayOrderId = razorpay_order_id;
            booking.razorpayPaymentId = razorpay_payment_id;

            await booking.save();

            return res.status(200).json({
                success:true,
                message:"Booking verified and saved successfully"
            });


       
        }catch(error){
            console.error("Payment verification error",error)

            return res.status(500).json({
                success:false,
                message:"Unable to veirfy payment"
            })

        }
    }
 


    module.exports={
        createOrder,verifyPayment
    }


