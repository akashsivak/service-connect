import { useState } from "react";

const HelpCenter = () => {
  const [active, setActive] = useState("General");

  return (
    <div className="bg-[#F2F3F7] rounded-2xl p-4 shadow-sm">
      
      {/* Tabs */}
      <div className="flex bg-black/10 rounded-full p-1 mb-4">
        {["FAQ", "CONTACT US"].map((tab) => (
          <button
            key={tab}
            className={`flex-1 py-2 text-sm rounded-full ${
              tab === "FAQ"
                ? "bg-white font-semibold"
                : "text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto">
        {["General", "Account", "Payment", "Service"].map((item) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
              active === item
                ? "bg-black text-white"
                : "bg-white text-gray-600"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HelpCenter;
