const Service = require("../models/Service");

const getServices = async (req,res)=>{
    try{
  const services = await Service.find().populate("provider","name role");
     
    return res.status(200).json({
        services
    });

    }catch(error){
     console.error(error);

     return res.status(500).json({
        message:"Internal Server Error"
     })
    }
};

const getServiceById = async (req,res)=>{
   try{
   const {id} = req.params;
   const service = await Service.findById(id).populate("provider","name role");

   if(!service){
    return res.status(404).json({
        message:"Service Not Found"
    });
   }

   return res.status(200).json({
    service
   });

   }catch(error){
     console.error(error);
     return res.status(500).json({
        message:"Internal Server Error"
     });

   } 
}


const createService = async(req,res)=>{
    try{
     
        if(req.user.role !== "Provider"){
            return res.status(403).json({
                success:false,
                message:"Only providers can create service"
            });
        }

        const{category,name,description,priceMin,priceMax,image} = req.body;

        const service = await Service.create({
            category,
            provider:req.user.userId,
            name,
            description,
            priceMin,
            priceMax,
            image
        });

        return res.status(201).json({
            message:"Service Created Successfully",
            service
        })


    }catch(error){
     console.error(error);

     return res.status(500).json({
        message:"Internal Server Error"
     })
    }
}


module.exports = {getServices,getServiceById,createService}