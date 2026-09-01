import React,{useState} from 'react'
import { BsArrowRightCircleFill } from "react-icons/bs";
import { useNavigate,useLocation } from "react-router-dom";
import { verifyOtp } from '../services/authService';
const OtpVerify = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [error,setError] = useState("");
  const [otp,setOtp] = useState("");
  const [success,setSuccess] = useState("")

  const email = location.state?.email;

 
  const handleVerifyOtp = async()=>{
 
    if(otp.length !== 6){
      setError("Please enter the 6 digit otp")
    return
  };

    try{
  const response = await verifyOtp({
        email,otp
    });

    setSuccess("Registration Successfull")
    setTimeout(()=>{
      navigate("/Page4")
    },1000);
    
    }catch(error){
    setError(error.response?.data?.message);
    }
  
  }

  return (
   <>

    {/* OTP verify */}
      <div className="flex flex-col items-center px-4 sm:px-6 mt-10">
        <span className="text-xs text-gray-500 mb-6">
          Code has been sent to (+1)*******6
        </span>

        {/* OTP BOXES */}
        <div className="flex gap-4">
          {[1,2,3,4,5,6].map((_, index) => (
            <input
              key={index}
              inputMode='numeric'
              type="password"
              value={otp[index] || ""}
              onChange={(e)=>{
              const value = e.target.value.replace(/\D/g,"");
              
              setError("")
              setOtp((prev)=>{
              const otpArray = prev.split("");
              otpArray[index] = value;
              return otpArray.join("");
              })

              }}
              maxLength="1"
              className="
                w-16 h-16
                bg-[#736A68]
                text-white
                text-2xl
                text-center
                rounded-2xl
                shadow-md
                outline-none
              "
            />
          ))}
        </div>

        <div className='flex flex-col items-center mt-6'>
        <p className='text-sm text-gray-500'>resend code in <span className='font-bold text-black text-lg'>59</span>s</p>
        </div>

        <div className='flex flex-col items-center mt-10'>
         <button className='bg-black h-12 sm:h-14 w-73 px-6 rounded-full text-white shdow-2xl hover:bg-green-900 flex items-center'
         onClick={handleVerifyOtp}>

          <span className='mx-auto text-lg font-medium'>Verify </span>

         <span><BsArrowRightCircleFill className='h-10 w-10' /></span>
         </button>
         
         <div className='grid grid-cols-3 gap-y-10 gap-x-20 text-gray-600 text-xl font-medium mt-10'>


          <button  className='text-center'>1</button>
          <button  className='text-center'>2</button>
          <button  className='text-center'>3</button>
          <button  className='text-center'>4</button>
          <button  className='text-center'>5</button>
          <button  className='text-center'>6</button>
          <button  className='text-center'>7</button>
          <button  className='text-center'>8</button>
          <button  className='text-center'>9</button>
          <button  className='text-center'>*</button>
          <button  className='text-center'>0</button>
          <button  className='text-center'>⌫</button>
         </div>
           
         
         <p>{error}</p>
         <p>{success}</p>
        </div>

      </div>
   </>
  )
}

export default OtpVerify