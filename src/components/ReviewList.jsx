import { useState } from "react";
import { Star, StarHalf } from "lucide-react";
import ReviewItem from "./ReviewItem";
import { useNavigate } from "react-router-dom";


export default function ReviewList() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("Excellent");

  const filters = ["Excellent", "Good", "Average", "Below Average"];

  return (
    <div className="w-full min-h-screen flex flex-col items-center  bg-gray-200 pt-16 py-8 px-4">
      
      {/* Rating */}
      <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
        4.8
      </h1>

      {/* Stars */}
      <div className="flex justify-center gap-1 mt-2 flex-wrap sm:flex-nowrap">
        {[1, 2, 3, 4].map(i => (
          <Star
            key={i}
            className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-yellow-400"
          />
        ))}
        <StarHalf className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-yellow-400" />
      </div>

      {/* Review Count */}
      <p className="text-sm sm:text-md text-gray-600 mt-2">
        Based on 448 Reviews
      </p>

      {/* Filter Buttons */}
      <div className="flex flex-wrap sm:flex-nowrap justify-center gap-2 sm:gap-3 mt-4">
        {filters.map(item => (
          <button
            key={item}
            onClick={() => setSelected(item)}
            className={`px-4 py-2 rounded-full border text-xs sm:text-sm transition
              ${
                selected === item
                  ? "bg-black text-white font-medium border-black shadow-lg shadow-black/40"
                  : "bg-white text-gray-800 shadow-sm shadow-black/30"
              }
            `}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 gap-4 mt-6 lg:grid-cols-2 lg:grid-rows-2 py-4 px-4">
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
        <ReviewItem />
      </div>

      {/* Write Review Button */}
      <button onClick={()=>navigate("/Page26")} className="bg-gray-900 text-white font-medium px-6 py-3 rounded-full mt-6 w-full max-w-xs sm:max-w-sm">
        Write a Review
      </button>
    </div>
  );
}
