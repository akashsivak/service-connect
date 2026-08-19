import React, { useState } from "react";
import { BsArrowRightCircleFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { MdLock } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import  { loginUser } from "../services/authService";

const AuthForm1 = () => {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const navigate = useNavigate();
  
  const handleLogin = async()=>{
    try{
   const response = await loginUser({email,password})
   localStorage.setItem("token",response.data.token);
   setError("");
   navigate("/page3")
    }catch(error){
    setError(error.response.data.message);
     
    }

  }


  return (
    <div className="w-full flex justify-center px-4 mt-10">
      {/* FORM CONTAINER */}
      <div className="w-full max-w-sm md:max-w-md lg:max-w-sm space-y-6">

        {/* HEADING */}
        <h2 className="text-2xl font-semibold text-center">
          Let's Sign In.!
        </h2>

        {/* SUBTEXT */}
        <p className="text-sm text-gray-500 text-center">
          Login to your account to continue your courses
        </p>

        {/* EMAIL */}
        
        <div className="relative w-full">
          <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-lg" />
                <input
                  type="text"
                  placeholder="Email"
                  value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  className="w-full h-11 md:h-9 text-base md:text-sm px-4 rounded bg-[#736A68] text-white outline-none pl-9 pr-4"
                />
        </div>

        {/* PASSWORD */}
       <div className="relative w-full">
         <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-lg" />
         <input
                 type="password"
                 placeholder="Password"
                 value={password}
                 onChange={(e)=>setPassword(e.target.value)}
                 className="w-full h-11 md:h-9 text-base md:text-sm px-4 rounded pl-9 pr-4 bg-[#736A68] text-white outline-none"
               />
       </div>

       {error && (
        <p>
          {error}
        </p>
       )}

        {/* REMEMBER + FORGOT */}
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-gray-700">
            <input type="checkbox" />
            Remember me
          </label>

          <span onClick={()=>navigate("/Page6")} className="text-gray-600 cursor-pointer">
            Forgot password?
          </span>
        </div>

        
          <button onClick={handleLogin} className=" relative w-full h-14 md:h-11 text-base md:text-sm  bg-[#1f2430] text-white rounded-full px-6 hover:bg-green-800 transition ">
         <span  className="absoulute inset-0 flex justify-center text:base md:text-sm font-medium">Sign in</span>
          <BsArrowRightCircleFill className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8" />
        </button>
         

      </div>
    </div>
  );
};

export default AuthForm1;
