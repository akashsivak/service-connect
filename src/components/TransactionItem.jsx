import React from "react";

export default function TransactionItem() {
  return (
    <div className="bg-gray-200 flex items-center justify-center p-2 sm:p-6 bg-gray-300">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white rounded-2xl shadow flex items-center gap-4 p-4 sm:p-5">

          {/* Thumbnail */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black rounded-2xl flex-shrink-0"></div>

          {/* Content */}
          <div className="flex-1">
            <h3 className="text-sm sm:text-base font-semibold text-slate-900">
              Build Personal Branding
            </h3>

            <p className="text-xs sm:text-sm text-gray-500">Web Designer</p>

            {/* Status Badge */}
            <div className="mt-2">
              <span className="inline-flex items-center gap-1 bg-teal-700 text-white text-xs sm:text-sm px-3 sm:px-5 py-1 rounded-md shadow">
                Paid
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}