import React from "react";
import { AlertOctagon } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ServiceRequestDetails() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col px-6 py-6 gap-4">
      {/* profile */}
      <div className="flex w-full gap-3 items-center justify-start mb-1">
        <img
          src="/svgs/profile.svg"
          style={{ objectFit: "cover" }}
          className="w-12 h-12 rounded-full object-cover"
          alt="Profile"
        />
        <div className="flex flex-col justify-center items-start">
          <p className="font-semibold text-sm text-[#1E1E1E]">Nazrul Islam</p>
          <p className="text-xs text-[#797c7b] flex items-center gap-1">
            Electrification <span className="text-yellow-500">💪</span>
          </p>
        </div>
      </div>

        {/* Card Body */}
        <div className="bg-white rounded-2xl shadow-lg px-4 sm:px-5 py-4">

          <p className="font-semibold text-sm sm:text-base mb-2">
            Booking Id : 12aa21w
          </p>

          {/* Title + Description */}
          <div className="text-sm sm:text-base mb-3">
            <p className="font-semibold">Title</p>
            <p className="ml-2">Bulb Change</p>

            <p className="font-semibold mt-2">Description</p>
            <p className="ml-2">
              askdjh jkljhdlkhasmnjlh jhhkh
            </p>
          </div>

          {/* Appointment */}
          <p className="font-semibold text-sm sm:text-base mb-1">Appointment</p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4">
            <div className="bg-gray-200 rounded-xl px-3 sm:px-4 py-2 text-sm sm:text-base shadow-md text-center">
              Jun 10, 2024
            </div>
            <div className="bg-gray-200 rounded-xl px-3 sm:px-4 py-2 text-sm sm:text-base shadow-md text-center">
              9:41 AM
            </div>
          </div>

          {/* Invoice */}
          <p className="font-semibold text-sm sm:text-base mb-1">Invoice</p>

          <div className="grid grid-cols-5 text-xs sm:text-sm font-semibold border-b pb-1">
            <span>Sl.no</span>
            <span>Description</span>
            <span className="text-center">Qty</span>
            <span className="text-center">Price</span>
            <span className="text-right">Total</span>
          </div>

          <div className="grid grid-cols-5 text-xs sm:text-sm mt-1 mb-2">
            <span>1</span>
            <span>Bulb Change</span>
            <span className="text-center">1</span>
            <span className="text-center">300</span>
            <span className="text-right">300</span>
          </div>

          <div className="flex justify-between font-semibold mt-2 text-sm sm:text-base">
            <span>Grand Total</span>
            <span>300</span>
          </div>

          {/* Terms */}
          <div className="mt-3 text-xs sm:text-sm">
            <p className="font-semibold">Terms and conditions</p>
            <p>Valid up to 1 month</p>
          </div>

          {/* Additional Requirements */}
          <div className="mt-3">
            <div className="flex items-center gap-1 text-red-600 font-semibold text-sm sm:text-base">
              <span>Additional Requirements</span>
              <AlertOctagon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <ul className="text-sm sm:text-base mt-1 ml-5 list-disc">
              <li>Provide Ladder</li>
              <li>Bulb should be provided</li>
            </ul>
          </div>
        </div>

        {/* Status Buttons */}
        <div className="mt-4 flex flex-col gap-3">
          <button onClick={()=>navigate("/Page34")} className="w-full bg-gray-900 text-white py-3 sm:py-3.5 rounded-full shadow flex justify-center font-medium hover:bg-gray-800 text-sm sm:text-base">
            Service Status
          </button>

          <button onClick={()=>navigate("/Page33")} className="w-full bg-gray-900 text-white py-3 sm:py-3.5 rounded-full shadow flex justify-center font-medium hover:bg-gray-800 text-sm sm:text-base">
            Payment Status
          </button>
        </div>
      </div>
   
  );
}