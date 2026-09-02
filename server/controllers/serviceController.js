const Service = require("../models/Service");

const getServices = async (req,res)=>{
    try{
  const services = await Service.find({});
     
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


const createService = async(req,res)=>{
    try{
     
        const{category,name,description,priceMin,priceMax,image} = req.body;

        const service = await Service.create({
            category,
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


module.exports = {getServices,createService}