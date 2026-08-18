const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req,res)=>{
    try{
  const {email, password, role} = req.body;

    const existingUser = await User.findOne({email});

    if(existingUser){
        return res.status(400).json({
            message:"Email already Registered"
        })
    }


    const hashedPassword = await bcrypt.hash(password,10);

    const user = await User.create({
        email,
        password:hashedPassword,
        role
    })

    return res.status(201).json({
        message:"User Registered Successfullly",
    })
}catch(error){
    console.error(error);
    return res.status(500).json({
     message:"Server Error"
    })
}
};

const login = async (req,res)=>{
       try{
      
        const{ email,password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message:"Invalid Email or Password"
            })
        }
        const isPasswordCorrect = await bcrypt.compare(password,user.password);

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

module.exports = {register,login};
    
  
