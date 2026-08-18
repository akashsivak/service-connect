import React from "react";
import { PiPhoneCallLight } from "react-icons/pi";

function CallContact() {
  return (
    <div className="bg-gray-50 flex flex-col items-center ">
      
      <div className="flex items-center justify-between w-full max-w-xs sm:max-w-md bg-white rounded-lg sm:rounded-xl shadow-sm sm:shadow-md p-2.5 sm:p-3 border border-gray-200 hover:shadow-md transition-shadow">
        
        {/* LEFT SECTION */}
        <div className="flex items-center space-x-2 sm:space-x-4 flex-1 min-w-0">

          {/* ROUND PROFILE PIC */}
          <img 
            src="#" 
            alt="profile"
            className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-black shadow border-2 border-gray-400 flex-shrink-0"
          />

          <div className="flex flex-col items-start min-w-0 flex-1">

            {/* NAME */}
            <span className="font-semibold text-xs sm:text-sm text-gray-900 truncate">
              Patricia D. Regalado
            </span>

            {/* CALL INFO */}
            <div className="flex items-center text-xs sm:text-sm text-gray-600 mt-0.5 sm:mt-1 flex-wrap">

              {/* BLUE SQUARE + SYMBOL */}
              <span className="w-3 h-3 flex-shrink-0 flex items-center justify-center border border-blue-600 text-blue-600 rounded-sm bg-white shadow-sm text-[9px] sm:text-[11px]">
                +
              </span>

              {/* LABEL */}
              <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Incoming</span>

              {/* SEPARATOR */}
              <span className="mx-1 sm:mx-2">|</span>

              {/* DATE */}
              <span className="text-xs sm:text-sm">Nov 08, 202X</span>
            </div>
          </div>
        </div>

        {/* CALL ICON */}
        <button className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 flex-shrink-0 ml-2 transition-colors">
          <PiPhoneCallLight size={18} className="sm:w-5.5 sm:h-5.5" />
        </button>
      </div>
</div>
    

  );
}

export default CallContact;