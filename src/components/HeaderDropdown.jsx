import React, { useState } from "react";
import { FaChevronCircleLeft } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { IoPrintOutline } from "react-icons/io5";
import { TbLocationShare } from "react-icons/tb";


const HeaderDropdown = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-black">
      {/* Left side: back arrow + title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-white">
          <FaChevronCircleLeft className="text-black h-7 w-7" />
        </div>
        <h2 className="text-base font-semibold text-white">E‑Receipt</h2>
      </div>

      {/* 3-dot menu */}
      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-1 rounded hover:bg-gray-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 6a2 2 0 11-4 0 2 2 0 014 0zm0 4a2 2 0 11-4 0 2 2 0 014 0zm0 4a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
            {/* Share */}
            
            <button className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
               Share<TbLocationShare className="h-4 w-4 text-gray-600" />
             
            </button>

            {/* Download */}
            <button className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
               Download<FiDownload className="h-4 w-4 text-gray-600" />
             
            </button>

            {/* Print */}
            <button className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
               Print<IoPrintOutline className="h-4 w-4 text-gray-600" />
             
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeaderDropdown;
