import React from 'react'

import { MapPin } from "lucide-react";


const BookingListAdmin = () => {
 return (
    <div className="space-y-5">

      {/* USER + STATUS */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <img
              src="/avatar.png"
              className="w-10 h-10 rounded-full"
              alt=""
            />
            <div>
              <p className="font-semibold text-indigo-900">Karen Hope</p>
              <p className="text-xs text-gray-500">User</p>
            </div>
          </div>

          <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
            Requested
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
          <MapPin size={14} />
          North Paravoor, Eravm
        </div>
      </div>

      {/* BOOKING INFO */}
      <div className="bg-indigo-50 rounded-xl p-4 space-y-3">
        <p className="text-sm font-semibold text-indigo-900">Title</p>
        <p className="text-sm text-gray-600">Bulb Change</p>

        <p className="text-sm font-semibold text-indigo-900">Description</p>
        <p className="text-xs text-gray-500 leading-relaxed">
          Bulb change required in hall and kitchen area.
        </p>

        <p className="text-sm font-semibold text-indigo-900">Images & Videos</p>
        <div className="flex gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-full bg-gray-300"
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-blue-100 text-blue-700 rounded px-2 py-1">
            Jun 10, 2024
          </div>
          <div className="bg-blue-100 text-blue-700 rounded px-2 py-1">
            9:41 AM
          </div>
        </div>
      </div>

      {/* REVIEW */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <p className="font-semibold text-indigo-900 text-sm mb-2">Review</p>

        <div className="flex gap-3">
          <div className="w-8 h-8 bg-black rounded-full" />
          <div className="flex-1">
            <p className="text-sm font-medium">Heather S. McMullen</p>
            <p className="text-xs text-gray-500">
              The course is very good dolor sit amet.
            </p>
            <div className="flex items-center gap-2 text-xs mt-1">
              ⭐ 4.2
              <span className="text-red-500">♥ 760</span>
              <span className="text-gray-400">2 weeks ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* COMPLAINT */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <p className="font-semibold text-indigo-900 text-sm mb-2">Complaint</p>
        <p className="text-xs text-gray-500 mb-2">
          The course is very good dolor sit amet.
        </p>

        <div className="flex gap-2">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-full bg-gray-300"
            />
          ))}
        </div>
      </div>

    </div>
  );
};

export default BookingListAdmin