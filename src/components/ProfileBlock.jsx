import React from 'react'

import { Mail, Phone, User } from "lucide-react";

const ProfileBlock = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 w-full max-w-sm">
      
      {/* Avatar */}
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <img
            src="/profile.jpg"
            alt="profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-pink-500"
          />
        </div>

        <h3 className="mt-4 font-semibold text-lg">Yash Ghori</h3>
        <p className="text-sm text-gray-500">
          Ahmedabad, Gujarat <br /> India
        </p>
      </div>

      <hr className="my-4" />

      {/* Details */}
      <div className="space-y-3 text-sm text-gray-600">
        <div className="flex items-center gap-3">
          <User size={16} />
          <span>Administrator</span>
        </div>
        <div className="flex items-center gap-3">
          <Phone size={16} />
          <span>+91 7048144030</span>
        </div>
        <div className="flex items-center gap-3">
          <Mail size={16} />
          <span>yghori@asite.com</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileBlock;