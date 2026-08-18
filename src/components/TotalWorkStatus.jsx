import React from "react";

const TotalWorkStatus = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 w-full max-w-xs">
      
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-sm">Total work done</h3>
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
          This Week
        </span>
      </div>

      {/* Circle */}
      <div className="flex justify-center items-center">
        <div className="relative w-36 h-36 rounded-full border-[10px] border-gray-200">
          <div className="absolute inset-0 rounded-full border-[10px] border-blue-500 border-t-transparent rotate-45"></div>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-semibold">5w: 2d</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalWorkStatus;
