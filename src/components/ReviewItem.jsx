
import React from "react";
import { Star, Heart } from "lucide-react";


export default function ReviewItem() {
  return (
    <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl shadow-lg shadow-gray-300/50 p-4  ">
      
      {/* Top Row */}
      <div className="flex items-start gap-3">
        
        {/* Avatar */}
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-black rounded-full shrink-0" />

        <div className="flex-1 min-w-0">
          
          {/* Name + Rating */}
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h2 className="font-bold text-base sm:text-lg text-gray-700 truncate">
              Heather S. McMullen
            </h2>

            <div className="flex items-center gap-1 bg-blue-50 border-2 rounded-full border-blue-400 px-2 py-0.5">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-semibold text-gray-800">4.2</span>
            </div>
          </div>

          {/* Review Text */}
          <p className="mt-2 text-sm sm:text-base font-semibold text-gray-700 leading-snug">
            The Course is Very Good dolor sit amet, con sect tur adipiscing elit.
            Naturales divitias dixit parab les esse..
          </p>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-3 ml-12 sm:ml-14">
        
        {/* Likes */}
        <div className="flex items-center gap-1 text-red-500">
          <Heart className="w-4 h-4 fill-red-500" />
          <span className="text-sm font-semibold text-gray-800">760</span>
        </div>

        {/* Time */}
        <span className="text-sm font-semibold text-gray-700">
          2 Weeks Ago
        </span>
      </div>
    </div>
  );
}