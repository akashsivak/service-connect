import React from 'react';
import { FaGoogle } from "react-icons/fa";
import { FaApple } from "react-icons/fa";

const Sociallogincomponent = () => {
  return(
    <div className='p-4 bg-gray-200 '>
        <div className='w-full bg-gray flex  flex-col items-center'>

            <span className='text-xs'>Or Continue with</span>
            <div className='flex gap-2 mt-3'>
            <button className='bg-white rounded-full h-8 w-8 flex '>
                <FaGoogle className='text-sm m-auto'/>


            </button>
            <button className='bg-white rounded-full h-8 w-8 '>
                <FaApple className='text-sm m-auto'/>

            </button>
            
      
        </div>
         <div className='mt-3'>
            <span className='text-xs'>Already have an account?</span>
            <button className='font-semibold text-xs'>SIGN IN</button>
        </div>

       

    </div>
    </div>
  );
}

export default Sociallogincomponent