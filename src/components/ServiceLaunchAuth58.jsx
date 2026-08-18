import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FiPhoneCall } from "react-icons/fi";

function ServiceLaunchAuth58() {
  return (
    <div className="w-full min-h-screen flex items-end justify-center bg-[#1e2746] px-4 pb-8 md:pb-12 lg:pb-16">
      
      {/* Card */}
      <div className="w-full max-w-[360px] md:max-w-[420px] lg:max-w-[480px] bg-[#1e2746] px-2 md:px-6 py-6 md:py-10">

        {/* Call Button */}
        <button className="w-full flex items-center gap-3 md:gap-4 bg-white text-[#1e2746] py-3 md:py-4 px-4 md:px-5 rounded-full shadow-md hover:opacity-90 transition">
          
          {/* Black Circle with Centered Icon */}
          <div className="w-8 h-8 md:w-9 md:h-9 bg-black rounded-full flex items-center justify-center">
            <FiPhoneCall className="text-white w-4 h-4 md:w-[18px] md:h-[18px]" />
          </div>

          <span className="text-sm md:text-base font-medium">Login with Email/Phone</span>
        </button>

        {/* Spacer */}
        <div className="h-3 md:h-4"></div>

        {/* Google Button */}
        <button className="w-full flex items-center gap-3 md:gap-4 bg-[#2a3566] text-white py-3 md:py-4 px-4 md:px-5 rounded-full shadow-md hover:opacity-90 transition">
          <div className="bg-white rounded-full p-1.5 md:p-2">
            <FcGoogle className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <span className="text-sm md:text-base font-medium">Login with Google</span>
        </button>

        {/* Sign Up Link */}
        <p className="text-center text-gray-400 text-xs md:text-sm mt-4 md:mt-6">
          Don't have an account? <a href="#" className="text-white hover:underline">Sign Up</a>
        </p>

      </div>
    </div>
  );
}

export default ServiceLaunchAuth58;