const mongoose = require("mongoose");


const ReviewSchema = new mongoose.Schema(
{

    service:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Service",
        required:true
    },
    customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    rating:{
        type:Number,
        required:true,
        min:1,
        max:5,
    },
    comment:{
        type:String,
        required:true,
        trim:true
    },
},
{
    timestamps:true,
}
);

ReviewSchema.index(

    {service:1,customer:1},
    {unique:true}
);

module.exports = mongoose.model("Review",ReviewSchema);

