import React from "react";
import { AiFillGoogleCircle } from "react-icons/ai";
import { FaApple } from "react-icons/fa";

const Footer1 = () => {
  return (
    <div className="mt-6 md:mt-4 flex flex-col items-center gap-4">

      {/* OR TEXT */}
      <span className="text-sm text-gray-700">
        Or Continue With
      </span>

      {/* SOCIAL ICONS */}
      <div className="flex items-center gap-4">
        <AiFillGoogleCircle className="h-10 w-10 text-gray-800 cursor-pointer hover:scale-105 transition" />
        <FaApple className="h-9 w-9 text-gray-800 cursor-pointer hover:scale-105 transition" />
      </div>

      {/* SIGN UP TEXT */}
      <p className="text-sm text-gray-700 text-center">
        Don't have an account?{" "}
        <span className="text-black underline font-semibold cursor-pointer">
          Sign up
        </span>
      </p>

    </div>
  );
};

export default Footer1;
