const mongoose = require("mongoose")

const ServiceSchema = new mongoose.Schema({
      category:{
        type:String,
        required:true,
      },

      provider:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User",
      },
      name:{
        type:String,
        required:true
      },
      
      description:{
        type:String,
        required:true
      },

      priceMin:{
        type:Number,
        required:true
      },
      priceMax:{
        type:Number,
        required:true
      },

      rating:{
        type:Number,
        default:0
      },
      reviews:{
        type:Number,
        default:0
      },
      image:{
        type:String,
        required:true
      }
});


module.exports = mongoose.model("Service",ServiceSchema);