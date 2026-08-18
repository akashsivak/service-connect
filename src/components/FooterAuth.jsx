import React from "react";
import { AiFillGoogleCircle } from "react-icons/ai";
import { FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const FooterAuth = () => {
  const navigate = useNavigate();
  return (
    <div className="mt-3 md:mt-6 flex flex-col items-center gap-4">

      {/* OR TEXT */}
      <span className="text-sm text-gray-600">
        Or Continue With
      </span>

      {/* SOCIAL ICONS */}
      <div className="flex items-center gap-4">
        <AiFillGoogleCircle className="w-10 h-10 text-gray-800 cursor-pointer hover:scale-105 transition" />
        <FaApple className="w-9 h-9 text-gray-800 cursor-pointer hover:scale-105 transition" />
      </div>

      {/* SIGN IN LINK */}
      <p className="text-sm text-gray-700">
        Already have an account?{" "}
        <span onClick={()=>navigate("/Page2")} className="text-black underline font-semibold cursor-pointer">
          Sign in
        </span>
      </p>

    </div>
  );
};

export default FooterAuth;
