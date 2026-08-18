import React, { useState } from "react";
import { PiPhoneCallLight } from "react-icons/pi";

function CallList() {
  const [activeTab, setActiveTab] = useState("call");

  const contacts = [
    { name: "Patricia D. Regalado", type: "Incoming", date: "Nov 08, 202X" },
    { name: "Virginia M. Patterson", type: "Outgoing", date: "Nov 07, 202X" },
    { name: "Dominick S. Jenkins", type: "Incoming", date: "Nov 06, 202X" },
    { name: "Duncan E. Hoffman", type: "Missed", date: "Nov 05, 202X" },
    { name: "Roy R. McCraney", type: "Incoming", date: "Nov 04, 202X" },
    { name: "Janice R. Norris", type: "Outgoing", date: "Nov 03, 202X" },
  ];

  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col items-center justify-start p-2 sm:p-4 md:p-8">
      
      {/* TOGGLE BAR */}
      <div className="flex justify-center mb-3 sm:mb-5 md:mb-8 w-full px-2 sm:px-4 md:px-0">
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-md h-9 sm:h-10 md:h-11 lg:h-12 bg-[#2e2e38] rounded-full flex items-center px-1 sm:px-1.5">

          {/* CALL BUTTON */}
          <button 
            onClick={() => setActiveTab("chat")}
            className={`w-1/2 h-7 sm:h-8 md:h-9 lg:h-10 rounded-full text-xs sm:text-sm md:text-base font-medium transition-all ${
              activeTab === "chat" 
                ? "bg-white text-gray-800" 
                : "text-gray-300 hover:text-gray-200"
            }`}
          >
            Chat
          </button>

          {/* CHAT BUTTON */}
          <button 
            onClick={() => setActiveTab("call")}
            className={`w-1/2 h-7 sm:h-8 md:h-9 lg:h-10 rounded-full text-xs sm:text-sm md:text-base font-medium transition-all ${
              activeTab === "call" 
                ? "bg-white text-gray-800" 
                : "text-gray-300 hover:text-gray-200"
            }`}
          >
            Call
          </button>

        </div>
      </div>

      {/* CONTACTS LIST - CALL TAB */}
      {activeTab === "call" && (
        <div className="w-full flex flex-col items-center space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-5 px-2 sm:px-4 md:px-0">
          {contacts.map((contact, index) => (
            <div key={index} className="flex items-center justify-between w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg bg-white rounded-md sm:rounded-lg md:rounded-xl shadow-sm md:shadow-md hover:shadow-md md:hover:shadow-lg p-2 sm:p-2.5 md:p-3 lg:p-4 border border-gray-200 transition-shadow">
              
              {/* LEFT SECTION */}
              <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4 flex-1 min-w-0">

                {/* ROUND PROFILE PIC */}
                <img 
                  src="#" 
                  alt="profile"
                  className="w-9 h-9 sm:w-11 sm:h-11 md:w-13 md:h-13 lg:w-16 lg:h-16 rounded-full bg-black shadow border-2 border-gray-400 flex-shrink-0"
                />

                <div className="flex flex-col items-start min-w-0 flex-1">

                  {/* NAME */}
                  <span className="font-semibold text-xs sm:text-sm md:text-base lg:text-lg text-gray-900 truncate w-full">
                    {contact.name}
                  </span>

                  {/* CALL INFO */}
                  <div className="flex items-center text-xs sm:text-xs md:text-sm lg:text-base text-gray-600 mt-0.5 sm:mt-1 md:mt-1.5 gap-1 flex-wrap">

                    {/* BLUE SQUARE + SYMBOL */}
                    <span className="w-2.5 h-2.5 flex-shrink-0 flex items-center justify-center border border-blue-600 text-blue-600 rounded-sm bg-white shadow-sm text-[8px] md:text-[9px] lg:text-[10px]">
                      +
                    </span>

                    {/* LABEL */}
                    <span className="text-xs md:text-sm lg:text-base">{contact.type}</span>

                    {/* SEPARATOR */}
                    <span className="text-xs md:text-sm">|</span>

                    {/* DATE */}
                    <span className="text-xs md:text-sm lg:text-base">{contact.date}</span>
                  </div>
                </div>
              </div>

              {/* CALL ICON */}
              <button className="p-1 sm:p-1.5 md:p-2 lg:p-2.5 rounded-full hover:bg-gray-100 flex-shrink-0 ml-1 sm:ml-2 transition-colors">
                <PiPhoneCallLight size={16} className="sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* CHAT TAB */}
      {activeTab === "chat" && (
        <div className="text-center text-gray-500 mt-8 sm:mt-10 md:mt-12 lg:mt-16">
          <p className="text-sm sm:text-base md:text-lg lg:text-xl">Chat messages will appear here</p>
        </div>
      )}
    </div>

  );
}

export default CallList;
