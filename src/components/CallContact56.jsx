import React from "react";
import { PiPhoneCallLight } from "react-icons/pi";

function CallContact() {
  const callData = [
    { name: "Patricia D. Regalado", type: "Incoming", date: "Nov 08, 202X", icon: "+" },
    { name: "Virginia M. Patterson", type: "Outgoing", date: "Nov 07, 202X", icon: "↑" },
    { name: "Dominick S. Jenkins", type: "Missed", date: "Nov 06, 202X", icon: "×" },
    { name: "Duncan E. Hoffman", type: "Incoming", date: "Nov 05, 202X", icon: "+" },
    { name: "Roy R. McCraney", type: "Outgoing", date: "Nov 04, 202X", icon: "↑" },
    { name: "Janice R. Norris", type: "Missed", date: "Nov 03, 202X", icon: "×" },
    { name: "Marilyn C. Amazon", type: "Incoming", date: "Nov 02, 202X", icon: "+" },
    { name: "Thomas J. Wilson", type: "Outgoing", date: "Nov 01, 202X", icon: "↑" },
    { name: "Sarah K. Roberts", type: "Missed", date: "Oct 31, 202X", icon: "×" },
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case "Incoming": return "border-blue-600 text-blue-600";
      case "Outgoing": return "border-green-600 text-green-600";
      case "Missed": return "border-red-600 text-red-600";
      default: return "border-gray-600 text-gray-600";
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-[#f3f2f7] min-h-0">

      {/* TOGGLE BAR */}
      <div className="p-3 md:p-4 bg-[#ecebf2] border-b border-gray-300 flex justify-center">
        <div className="w-[260px] md:w-[320px] lg:w-[400px] h-[42px] md:h-[48px] bg-[#2e2e38] rounded-full flex items-center px-1">

          {/* CHAT */}
          <button className="w-1/2 h-[34px] md:h-[40px] text-sm md:text-base font-medium text-gray-300">
            Chat
          </button>

          {/* CALL (ACTIVE) */}
          <button className="w-1/2 h-[34px] md:h-[40px] bg-white rounded-full text-sm md:text-base font-medium text-gray-800">
            Call
          </button>

        </div>
      </div>

      {/* CALL LIST */}
      <div className="flex-1 overflow-y-auto py-2 md:py-4 pb-20">

        {callData.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 md:gap-4 lg:gap-5 px-4 md:px-6 lg:px-8 py-3 md:py-4 mx-4 my-2 md:my-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            {/* AVATAR */}
            <div className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full bg-gray-700 flex-shrink-0 border-2 border-gray-400" />

            {/* TEXT */}
            <div className="flex-1 min-w-0">
              <p className="text-sm md:text-base lg:text-lg font-semibold text-gray-800">
                {item.name}
              </p>
              <div className="flex items-center text-xs md:text-sm lg:text-base text-gray-500 mt-1">
                {/* CALL TYPE INDICATOR */}
                <span className={`w-3 h-3 md:w-4 md:h-4 flex items-center justify-center border rounded-sm bg-white shadow-sm text-[10px] md:text-xs ${getTypeColor(item.type)}`}>
                  {item.icon}
                </span>
                <span className="ml-2">{item.type}</span>
                <span className="mx-2">|</span>
                <span>{item.date}</span>
              </div>
            </div>

            {/* CALL BUTTON */}
            <button className="p-2 md:p-3 rounded-full hover:bg-gray-100 transition-colors">
              <PiPhoneCallLight className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-gray-600" />
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default CallContact;