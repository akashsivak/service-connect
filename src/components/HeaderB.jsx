import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CircleChevronLeft,
  Search,
  Phone,
  SlidersHorizontal,
  MoreVertical,
} from "lucide-react";
import { CgProfile } from "react-icons/cg";
import { IoNotificationsOutline } from "react-icons/io5";
import { FiMenu } from "react-icons/fi";

export default function Header({
  title = "edit ads",
  showFiMenu = false,
  showBack = false,
  showSearch = false,
  showPhone = false,
  showFilter = false,
  showMenu = false,
  theme = "black",
  showCgProfile = false,
  showIoNotificationsOutline = false,
}) {
  const navigate = useNavigate();

  const isDark = theme === "black";
  const bgColor = isDark ? "bg-[#1C1B1F]" : "bg-white";
  const textColor = isDark ? "text-white" : "text-[#1C1B1F]";
  const hoverColor = isDark ? "hover:bg-gray-800" : "hover:bg-gray-100";

  const BackIcon = isDark ? CircleChevronLeft : ArrowLeft;

  return (
    <header
      className={`flex items-center justify-between px-4 py-4 ${bgColor} ${textColor}`}
    >
      {/* Left */}
      <div className="flex items-center gap-2">
        {showFiMenu && (
          <button  
          onClick={() => navigate}
          className={`p-1 rounded-full ${hoverColor}`}>
            <FiMenu size={22} />
          </button>
        )}

        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className={`p-1 rounded-full ${hoverColor}`}
          >
            <BackIcon size={24} />
          </button>
        )}
        <h1 className="text-lg font-semibold uppercase">{title}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {showPhone && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <Phone size={22} />
          </button>
        )}
        {showFilter && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <SlidersHorizontal size={22} />
          </button>
        )}
        {showSearch && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <Search size={22} />
          </button>
        )}
        {showMenu && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <MoreVertical size={22} />
          </button>
        )}
        {showIoNotificationsOutline && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <IoNotificationsOutline size={22} />
          </button>
        )}
        {showCgProfile && (
          <button className={`p-1 rounded-full ${hoverColor}`}>
            <CgProfile size={22} />
          </button>
        )}
      </div>
    </header>
  );
}
