import { Check } from "lucide-react";

export default function WorkCard({
  category,
  title,
  rating,
  time,
  showTick,
}) {
  return (
    <div className="relative bg-white rounded-2xl p-3 flex gap-3 shadow-sm">

      {showTick && (
  <div className="absolute -top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow">
    <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
      <Check size={12} className="text-green-500" />
    </div>
  </div>
)}

      <div className="w-20 h-20 bg-gray-800 rounded-xl shrink-0" />

      <div className="flex-1">
        <p className="text-xs text-orange-500 font-medium">
          {category}
        </p>

        <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center gap-2 mt-2 text-xs text-gray-800">
          <span> {rating}</span>
          <span>|</span>
          <span>{time}</span>
        </div>
      </div>
    </div>
  );
}
