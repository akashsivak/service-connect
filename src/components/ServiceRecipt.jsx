import React from "react";
import { AlertOctagon, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ServiceReceipt({service}) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full min-h-screen bg-transparent flex flex-col gap-2 px-6 py-6">
        {/* Header */}
        <h2 className="text-sm sm:text-base font-semibold mb-2">Appointment</h2>

        {/* Date + Time */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4">
          <div className="bg-gray-200 rounded-xl px-3 sm:px-4 py-2 text-sm sm:text-base shadow-md text-center">
            Jun 10, 2024
          </div>
          <div className="bg-gray-200 rounded-xl px-3 sm:px-4 py-2 text-sm sm:text-base shadow-md text-center">
            9:41 AM
          </div>
        </div>

        {/* Invoice Section */}
        <div className="border rounded-2xl p-3 sm:p-4">
          <h3 className="font-semibold mb-2 text-sm sm:text-base">Invoice</h3>

          {/* Table Header */}
          <div className="grid grid-cols-4 text-xs sm:text-sm font-semibold mb-1">
            <span>Sl.no</span>
            <span>Description</span>
            <span className="text-center">Qty</span>
            <span className="text-right">Price</span>
          </div>

          {/* Table Row */}
          <div className="grid grid-cols-4 text-xs sm:text-sm mb-2">
            <span>1</span>
            <span>{service?.name || ""}</span>
            <span className="text-center">1</span>
            <span className="text-right">300</span>
          </div>

          {/* Total */}
          <div className="flex justify-between mt-2 text-sm sm:text-base font-semibold">
            <span>₹{service?.priceMin}-{service?.priceMax}</span>
            <span>₹{service?.priceMin}-{service?.priceMax}</span>
          </div>

          {/* Terms */}
          <div className="mt-4 text-xs sm:text-sm">
            <p className="font-semibold">Terms and conditions</p>
            <p>Valid up to 1 month</p>
          </div>

          {/* Additional Requirements */}
          <div className="mt-3">
            <div className="flex items-center gap-2 text-red-600 font-semibold">
              <AlertOctagon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm">Additional Requirements</span>
            </div>
            <ul className="text-xs sm:text-sm mt-1 ml-5 list-disc">
              <li>Provide Ladder</li>
              <li>Bulb should be provided</li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col gap-3">
          <button onClick={()=>navigate("/Page21")} className="w-full flex items-center justify-between bg-gray-900 text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-full shadow hover:bg-gray-700 transition">
            <span className="font-medium text-sm sm:text-base">Complete Payment</span>
            <span className="bg-white rounded-full p-2 flex items-center justify-center">
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
            </span>
          </button>

          <button onClick={()=>navigate("/Page30")} className="w-full flex items-center justify-between bg-red-800 text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-full shadow hover:bg-red-600 transition">
            <span className="font-medium text-sm sm:text-base">Raise a Complaint</span>
            <span className="bg-white rounded-full p-2 flex items-center justify-center">
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-red-800" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}