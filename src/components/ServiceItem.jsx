import { Star, CheckCircle2 } from "lucide-react";

export default function ServiceItem({
  category = "Graphic Design",
  title = "Graphic Design Advanced",
  rating = 4.2,
  image = null,
  onClick,
}) {
  return (
    <div 
    onClick={onClick}
    className="relative flex bg-white rounded-xl shadow-md overflow-hidden">
      
      {/* Left Image */}
      <div className="w-24 h-24 bg-black flex-shrink-0">
        {image && (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        )}
      </div>

      {/* Right Content */}
      <div className="flex-1 p-3">
        <p className="text-xs text-orange-500 font-medium">
          {category}
        </p>

        <h3 className="text-sm font-semibold text-gray-800 truncate">
          {title}
        </h3>

        <div className="flex items-center gap-1 mt-1 text-sm text-gray-600">
          <Star className="w-4 h-4 text-yellow-500" />
          <span>{rating}</span>
        </div>
      </div>

      {/* Status Icon */}
      <div className="absolute top-2 right-2">
        <CheckCircle2 className="w-5 h-5 text-green-500" />
      </div>
    </div>
  );
}
