import { useState } from "react";
import { Star, StarHalf } from "lucide-react";
import ReviewItem from "./ReviewItem";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getReviews } from "../services/reviewService";

export default function ReviewList({serviceId}) {
  console.log("Service id in reviewlist",serviceId);
  const navigate = useNavigate();
  const [selected, setSelected] = useState("Excellent");

  const filters = ["Excellent", "Good", "Average", "Below Average"];
 
  const {
    data,
    isError,
    isLoading
  }=useQuery({
    queryKey:["reviews",serviceId],
    queryFn: async ()=>{
      const response = await getReviews(serviceId);
      console.log("Reviews api response",response.data);
      return response.data;
    },
    enabled:!! serviceId,
  })

  if(isLoading) return <p>Loading Reviews...</p>
  if(isError) return <p>Unabble to load reviews...</p>

  const reviews = data?.reviews ?? [];

  const filteredReviews = reviews.filter((review)=>{
    if(selected === "Excellent") return review.rating === 5;
    if(selected === "Good") return review.rating === 4;
    if(selected === "Average") return review.rating === 3;
    if(selected === "Below Average") return review.rating <=2;

    return true;

  })

  const averageRating = data?.averageRating ?? 0;

  const fullStars = Math.floor(averageRating);
  const hasHalfStars = averageRating % 1 >=0.5
  const emptyStars = 5 -fullStars - (hasHalfStars ? 1 : 0);

  return (
    <div className="w-full min-h-screen flex flex-col items-center  bg-gray-200 pt-16 py-8 px-4">
      
      {/* Rating */}
      <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
        {data?.averageRating ?? 0}
      </h1>

      {/* Stars */}
      <div className="flex justify-center gap-1 mt-2 flex-wrap sm:flex-nowrap">
         
         {Array.from({length:fullStars}).map((_,index)=>(
          <Star
          key={index}
          className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-yellow-400"
          />
         ))}

         {
          hasHalfStars && (
            <StarHalf
            className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-yellow-400"
            />
          )
         }

         {Array.from({length:emptyStars}).map((_,index)=>(
          <Star
          key={`empty-${index}`}
          className="w-4 h-4 sm:w-5 sm:h-5 text-gray400"
          />
         ))}


      </div>

      {/* Review Count */}
      <p className="text-sm sm:text-md text-gray-600 mt-2">
        Based on {data?.totalReviews ?? 0} {(data?.totalReviews ?? 0) === 1 ? "Review" : "Reviews"}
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
        {filteredReviews.length > 0 ? (
 filteredReviews.map((review)=>(
        <ReviewItem key={review._id} review={review} />
      ))
    ):(
      <p>No reviews found for this rating</p>
        )}
     
      </div>

      {/* Write Review Button */}
      <button onClick={()=>navigate("/page26",{
        state:{
          serviceId:serviceId
        }
      })} className="bg-gray-900 text-white font-medium px-6 py-3 rounded-full mt-6 w-full max-w-xs sm:max-w-sm">
        Write a Review
      </button>
    </div>
  );
}
