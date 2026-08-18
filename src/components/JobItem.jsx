import React from "react";
import {
  Calendar,
  Clock,
  ArrowRight,
  X,
  AlertOctagon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function JobItem() {
  const navigate = useNavigate();
  return (
    <div className="w-full max-w-sm sm:max-w-md bg-white rounded-3xl shadow-lg border border-gray-100 flex overflow-hidden mt-4 mb-4">
     
      
      {/* Left Accent Bar */}
      <div className="w-3 sm:w-4 bg-green-800 shrink-0" />

      <div className="flex-1 p-4 sm:p-6 relative">
        
        {/* Header */}
        <div className="flex justify-between items-start gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg sm:text-2xl font-bold text-slate-600">
              Tap Repair
            </h2>
            <button className="text-slate-400 text-sm hover:underline font-medium">
              View
            </button>
          </div>

          <button className="text-slate-300 hover:text-slate-500">
            <X className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.5} />
          </button>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 mt-4 mb-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-indigo-200" />
          <span className="text-base sm:text-xl text-slate-400 font-medium">
            Keshavan
          </span>
        </div>

        <p className="text-slate-400 text-sm sm:text-lg mb-4 font-medium">
          Active
        </p>

        {/* Date & Time */}
        <div className="flex flex-col sm:grid sm:grid-cols-2 gap-2 sm:gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="text-orange-500 w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-slate-400 text-sm sm:text-lg">
              March 20, 2021
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="text-amber-400 w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-slate-400 text-sm sm:text-lg">
              09.00 - 10.00 AM
            </span>
          </div>
        </div>

        {/* Amount & Requirements */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <div className="text-slate-400 text-base sm:text-xl font-medium">
            Amount : 300 /-
          </div>

          <div className="flex items-center gap-2">
            <AlertOctagon className="text-red-600 w-6 h-6 sm:w-8 sm:h-8" strokeWidth={2.5} />
            <span className="text-red-500 text-xs sm:text-sm font-semibold leading-tight">
              Additional <br className="hidden sm:block" />
              Requirements
            </span>
          </div>
        </div>

        {/* Button */}
        <button onClick={()=>navigate("/Page29")}  className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-5 rounded-full flex items-center justify-between transition">
          <span className="flex-1 text-center text-sm sm:text-md">
            Complete Payment
          </span>
          <span className="bg-white rounded-full p-1 ml-2">
            <ArrowRight className="text-green-700 w-4 h-4 sm:w-5 sm:h-5" />
          </span>
        </button>
      </div>
    </div>
  );
}