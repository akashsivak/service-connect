import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ChatList66() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("chat");

  const chats = [
    ["Virginia M. Patterson", "Hi, Good Evening Bro!", "14:59", "03"],
    ["Dominick S. Jenkins", "I just finished it.", "06:35", "02"],
    ["Duncan E. Hoffman", "How are you?", "08:10", ""],
    ["Roy R. McCraney", "OMG. This is Amazing!", "21:07", "05"],
    ["Janice R. Norris", "Wow.. This is really epic", "09:15", ""],
    ["Marilyn C. Amazon", "Hi, Good Evening Bro!", "14:59", ""],
  ];

  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col items-center justify-start p-2 sm:p-4 md:p-8">

     
        {/* TOGGLE BAR */}
        <div className="flex justify-center mb-3 sm:mb-5 md:mb-8 w-full px-2 sm:px-4 md:px-0">
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md h-9 sm:h-10 md:h-11 lg:h-12 bg-[#2e2e38] rounded-full flex items-center px-1 sm:px-1.5">

            {/* CHAT BUTTON (ACTIVE) */}
            <button 
              onClick={() => setActiveTab("chat")}
              className={`w-1/2 h-6 sm:h-7 md:h-8 lg:h-9 rounded-full text-xs sm:text-xs md:text-sm lg:text-base font-medium transition-all ${
                activeTab === "chat"
                  ? "bg-white text-gray-800"
                  : "text-gray-300 hover:text-gray-200"
              }`}
            >
              Chat
            </button>

            {/* CALL BUTTON */}
            <button 
              onClick={() =>{setActiveTab("call");
                navigate("/Page47")
              }}
              className={`w-1/2 h-6 sm:h-7 md:h-8 lg:h-9 rounded-full text-xs sm:text-xs md:text-sm lg:text-base font-medium transition-all ${
                activeTab === "call"
                  ? "bg-white text-gray-800"
                  : "text-gray-300 hover:text-gray-200"
              }`}
            >
              Call
            </button>

          </div>
        </div>

        {/* CHAT LIST */}
        {activeTab === "chat" && (
          <div className="w-full flex flex-col items-center space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-5 px-2 sm:px-4 md:px-0">

            {chats.map((item, index) => (
              <div
                onClick={()=>navigate("/Page46")}
                key={index}
               className="flex items-center justify-between w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg bg-white rounded-md sm:rounded-lg md:rounded-xl shadow-sm md:shadow-md hover:shadow-md md:hover:shadow-lg p-2 sm:p-2.5 md:p-3 lg:p-4 border border-gray-200 transition-shadow">
              
                {/* AVATAR */}
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-gray-700 flex-shrink-0" />

                {/* TEXT */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm md:text-base font-semibold text-gray-800 truncate">
                    {item[0]}
                  </p>
                  <p className="text-xs sm:text-xs md:text-sm text-gray-500 truncate">
                    {item[1]}
                  </p>
                </div>

                {/* RIGHT SIDE: UNREAD COUNT + TIME */}
                <div className="flex flex-col items-end gap-0.5 sm:gap-1 flex-shrink-0">
                  {item[3] && (
                    <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 rounded-full bg-black text-white text-[8px] sm:text-[9px] md:text-[10px] font-semibold flex items-center justify-center">
                      {item[3]}
                    </div>
                  )}
                  <div className="text-[8px] sm:text-[9px] md:text-[10px] text-gray-400">
                    {item[2]}
                  </div>
                </div>
              </div>
            ))}

          </div>
        )}

        {/* CALL TAB */}
        {activeTab === "call" && (
          <div className="flex-1 flex items-center justify-center text-gray-500 p-4 sm:p-6 md:p-8">
            <p className="text-sm sm:text-base md:text-lg">Calls will appear here</p>
          </div>
        )}
      </div>
  
  );
}

export default ChatList66;