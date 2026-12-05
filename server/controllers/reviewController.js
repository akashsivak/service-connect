const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Service = require("../models/Service");



const createReview = async(req,res)=>{

    try{

        console.log("CREATE REVIEW CONTROLLER REACHED");
console.log("ACTUAL REQUEST URL:", req.originalUrl);
console.log("ACTUAL ROUTE PARAMS:", req.params);
        const{serviceId} = req.params;
        const{rating,comment} = req.body;

        // Validate Rating

        if(!Number.isInteger(rating) || rating < 1 || rating > 5){

            return res.status(400).json({
                success:false,
                message:"Rating must be a whole number between 1 and 5"
            })
        }

        // Validate Comment


        if(typeof comment !== "string" || !comment.trim()){

            return res.status(400).json({
                success:false,
                message:"Review comment is required"
            })
        }


        // Check if the service exists


        const service = await Service.findById(serviceId);

        if(!service){
            return res.status(404).json({
                success:false,
                message:"Service not found"
            })  
        }

        // Check whether the customer has eligible booking

        const booking = await Booking.findOne({
            customer:req.user.userId,
            service:serviceId,
            status:"Completed",
            paymentStatus:"Paid",
        });

   


        if(!booking){
            return res.status(403).json({
                success:false,
                message:"You can review a service only after a paid,completed booking"
            });
        };


        // create a review

 
        console.log("Creating review for:", {
  serviceId,
  customerId: req.user.userId
});

        const review = await Review.create({
            service:serviceId,
            customer:req.user.userId,
            rating,
            comment:comment.trim()
        });

        // Recalculate average rating and review count


        const result = await Review.aggregate([

            {$match :{service:service._id}},
            {
                $group:{
                    _id:"$service",
                    averageRating:{$avg:"$rating"},
                    totalReviews:{$sum:1},
                },
            },
        ]);

        const {averageRating,totalReviews} = result[0];

        service.rating = averageRating;
        service.reviews = totalReviews;
        await service.save();


        return res.status(201).json({
            success:true,
            message:"Review submitted successfully",
            review,
            rating:service.rating,
            totalReviews:service.reviews
        });
    }catch(error){
        if(error.code === 11000){

            return res.status(409).json({
                success:false,
                message:"Review already submitted"
            });
        }

            console.error("create error",error);

            return res.status(500).json({
                success:false,
                message:"internal server error"
            });
        
    }
};

const getReviews = async(req,res)=>{
    try{

        const {serviceId} = req.params;


        const service = await Service.findById(serviceId);


        if(!service){
            return res.status(404).json({
                success:false,
                message:"Service not found"
            });
        }


        const reviews = await Review.find({service:serviceId})
        .populate("customer","name")
        .sort({ createdAt:-1 });
    


        return res.status(200).json({
            success:true,
            averageRating:service.rating,
            totalReviews:service.reviews,
            reviews
        })
    }catch(error){
        console.error("Get Reviews Error",error);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });
    }
}




module.exports = {createReview,getReviews}