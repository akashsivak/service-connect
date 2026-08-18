import React from "react";
import {
  ArrowLeft,
  CircleChevronLeft,
  Search,
  Phone,
  SlidersHorizontal,
  MoreVertical,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Header({
  title="edit ads",
  onBackClick,
  showBack = true,
  showSearch = false,
  showPhone = false,
  showFilter = false,
  showMenu = false,
  theme = "black", // "black" or "white"
}) {
  const isDark = theme === "black";
  const bgColor = isDark ? "bg-[#1C1B1F]" : "bg-white";
  const textColor = isDark ? "text-white" : "text-[#1C1B1F]";
  const hoverColor = isDark ? "hover:bg-gray-800" : "hover:bg-gray-100";
  const navigate = useNavigate();


  const BackIcon = isDark ? CircleChevronLeft : ArrowLeft;

  return (
    <header
      className={`flex items-center justify-between px-4 py-4 lg:px-6 lg:py-5 ${bgColor} ${textColor} transition-all flex-shrink-0`}
    >
      {/* Left Section */}
      <div className="flex items-center gap-2 lg:gap-3">
        {showBack && (
          <button onClick={onBackClick} className={`p-1 rounded-full ${hoverColor}`}>
            <BackIcon className="w-6 h-6 lg:w-7 lg:h-7" />
          </button>
        )}
        <h1 className="text-lg lg:text-xl font-semibold">{title}</h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 lg:gap-4">
        {showPhone && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <Phone className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        )}
        {showFilter && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <SlidersHorizontal className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        )}
        {showSearch && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <Search className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        )}
        {showMenu && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <MoreVertical className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        )}
      </div>
    </header>
    
  );
}