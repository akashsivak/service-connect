const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const register = async (req,res)=>{
    try{
  const {name,email, password, role} = req.body;

    const existingUser = await User.findOne({email});

    if(existingUser){
        return res.status(400).json({
            message:"Email already Registered"
        })
    }


    const hashedPassword = await bcrypt.hash(password,10);

    const user = await User.create({
        name,
        email,
        password:hashedPassword,
        role
    })




    const otp = crypto.randomInt(100000, 1000000).toString();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
    user.otp = otp;
    user.otpExpiresAt = otpExpiresAt
    
  
    await user.save();

    console.log("Generated otp:",otp);

    return res.status(201).json({
        message:"User Registered Successfullly",
        otp
    })
}catch(error){
    console.error(error);
    return res.status(500).json({
     message:"Server Error"
    })
}
};

const login = async (req,res)=>{
    console.log("LOGIN FUNCTION CALLED");
       try{
      
        const{ email,password} = req.body;
    
        const user = await User.findOne({email});
      
        if(!user){
            return res.status(400).json({
                message:"Invalid Email or Password"
            })
        }
        const isPasswordCorrect = await bcrypt.compare(password,user.password);

        console.log("Password recieved",typeof password,password?.length);
        console.log("Password matches",isPasswordCorrect);


        if(!isPasswordCorrect){
            return res.status(400).json({
                message:"Invalid email or password"
            })
        }
       
        const token = jwt.sign(
            {userId:user._id,role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        )

        return res.status(200).json({
            message:"Login Successfull",
            token
        });

       }
       catch(error){
        console.error(error)
        return res.status(500).json({
            message:"Server Error"
        })
       }
    
}


const verifyOtp = async (req,res)=>{
    const {email, otp} = req.body;
     const user = await User.findOne({email});


     if(!user){
        return res.status(400).json({
            message:"User not found"
        })
     }

     if(otp !==user.otp){
        return res.status(400).json({
            message:"Invalid otp"
        });
     }

     if(Date.now() > user.otpExpiresAt.getTime()){
        return res.status(400).json({
            message:"Otp expired"
        });
     }

    user.otp = undefined;
    user.otpExpiresAt = undefined;

    await user.save();

     return res.status(200).json({
        message:"Otp verified successfully"
     })
}

module.exports = {register,login,verifyOtp};
    
  
