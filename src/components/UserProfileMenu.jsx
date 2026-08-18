import React, { useState } from "react";
import { X, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

function UserProfileMenu() {
  const navigate = useNavigate();
  const menuItems = [
    {
     label:"My Profile",
    },
    {
   label: "Request",
   onClick: ()=> navigate("/Page70")
    },
    {
   label: "My Services",
   onClick: ()=> navigate("/Page69")
    },
    {
   label: "Ad Management",
   onClick: ()=> navigate("/Page88")
    },
    {
   label: "History",
    },
    {
   label: "Financial Data",
    },
    {
   label: "Settings",
    },
    {
   label: "Leads",
   onClick: ()=> navigate("/Page77")
    },
    {
   label: "My Ratings",
   onClick: ()=> navigate("/Page86")
    },
    {
   label: "Complaint and disputes",
    },
    {
   label: "Financial Management",
    },
    {
   label: "Franchisee Details",
   onClick: ()=> navigate("/Page87")
    },
  ];

  const [activeItem, setActiveItem] = useState("My Profile");
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">
      {/* SAME WIDTH STRATEGY AS PROFILE PAGE */}
      <div
        className="
          w-full
          max-w-md
          md:max-w-2xl
          lg:max-w-4xl
        "
      >
        {/* Drawer */}
        <div className="bg-gradient-to-b from-[#0f172a] to-[#020617] rounded-3xl text-white flex flex-col min-h-[85vh] shadow-2xl">

          {/* Close button */}
          <div className="flex justify-end p-4">
            <button
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            >
              <X size={16} />
            </button>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-4 px-6 pb-4 border-b border-white/10">
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-full bg-gray-500" />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#020617] rounded-full" />
            </div>

            <div>
              <p className="text-sm font-semibold">Stone Stellar</p>
              <p className="text-xs text-white/60">UID: CUFRADEL10032</p>
              <p className="text-xs text-green-400">Online</p>
            </div>
          </div>

          {/* Menu */}
          <div className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() =>
                  { setActiveItem(item.label);
                item.onClick()
                }}
                className={`
                  w-full text-left px-5 py-3 rounded-xl text-sm transition
                  ${
                    activeItem === item.label
                      ? "bg-gray-500/30 text-white"
                      : "text-white/70 hover:bg-white/10"
                  }
                `}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Logout */}
          <div className="pb-6 flex justify-center">
            <button className="flex items-center gap-3 text-white/70 hover:text-white transition">
              <LogOut size={18} />
              <span className="text-sm">Logout</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default UserProfileMenu;
