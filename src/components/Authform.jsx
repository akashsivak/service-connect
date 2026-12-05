import React, { useState } from "react";
import { BsArrowRightCircleFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { MdLock } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

const Authform = () => {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [confirmPassword,setConfirmPassword] = useState("")
  const [error,setError] = useState("");
  const [success,setSuccess] =useState("");
const navigate = useNavigate();


const handleRegister = async()=>{
  setError("")
  try{
 if(password!==confirmPassword){
  setError("Passwords do not match")
    return;
  } const response  = await registerUser({
    name,
    email,
    password,
    role:"customer"
  })
  console.log(response.data.otp);
  setSuccess(response.data.message);
  navigate("/Page3",{
    state:{email}
  });
  }catch(error){
   setError(error.response?.data?.message)
  }
 
}

  return (
    <div className="w-full flex justify-center px-4">
      
      {/* FORM CONTAINER */}
      <div className="w-full max-w-sm md:max-w-xs lg:max-w-sm mx-auto md:space-y-3 space-y-5 ">

        {/* HEADING */}
        <h2 className="text-2xl md:text-xl lg:text-2xl font-semibold text-center">
          Getting Started.!
        </h2>
            

            <div className="space-y-5 md:space-y-4">
              
{/* EMAIL */}


<div className="relative w-full">
  <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-lg" />
        <input
          type="text"
          placeholder="Name"
          onChange={(e=>setName(e.target.value))}
          value={name}
          className="w-full h-11 md:h-9 text-base md:text-sm px-4 rounded bg-[#736A68] text-white outline-none pl-9 pr-4"
        />
</div>


<div className="relative w-full">
  <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-lg" />
        <input
          type="text"
          placeholder="Email"
          onChange={(e=>setEmail(e.target.value))}
          value={email}
          className="w-full h-11 md:h-9 text-base md:text-sm px-4 rounded bg-[#736A68] text-white outline-none pl-9 pr-4"
        />
</div>

    
{/* PASSWORD */}
<div className="relative w-full">
  <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-lg" />
  <input
          type="password"
          placeholder="Password"
          onChange={(e=>setPassword(e.target.value))}
          value={password}
          className="w-full h-11 md:h-9 text-base md:text-sm px-4 rounded pl-9 pr-4 bg-[#736A68] text-white outline-none"
        />
</div>
      

        {/* CONFIRM PASSWORD */}
        <div className="relative w-full">
  <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-lg" />
  <input
          type="password"
          placeholder=" Confirm Password"
          onChange={(e=>setConfirmPassword(e.target.value))}
          value={confirmPassword}
          className="w-full h-11 md:h-9 text-base md:text-sm px-4 rounded pl-9 pr-4 bg-[#736A68] text-white outline-none"
        />
</div>

 
 {error && (
  <p>{error}</p>
 )}


 {success && (
  <p>{success}</p>
 )}
 
            </div>
        
          {/* CHECKBOX */}
        <div className="pt-2">
         <div className="flex items-center gap-2 text-sm">
          <input type="checkbox" />
          <span>Agree to terms and & Conditions</span>
        </div>

        </div>

       
        
         {/* BUTTON */}

         <div className="pt-3">
          <button className=" relative w-full h-14 md:h-11 text-base md:text-sm  bg-[#1f2430] text-white rounded-full px-6 hover:bg-green-800 transition" 
          onClick={handleRegister}>
         <span className="absoulute inset-0 flex justify-center text:base md:text-sm font-medium">Sign in</span>
          <BsArrowRightCircleFill className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8" />
        </button>
         </div>
        
       

      </div>
    </div>
  );
};

export default Authform;
