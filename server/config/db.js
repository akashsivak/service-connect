console.log("🔥 UPDATED DB.JS IS RUNNING");
const mongoose = require("mongoose");

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
       
        console.log("MONGO DB CONNECTED SUCCESSFULLY")
    }catch(error){
        console.error("MONGO DB CONNECTION FAILED:",error.message );
        process.exit(1);
    }
};


module.exports = connectDB;