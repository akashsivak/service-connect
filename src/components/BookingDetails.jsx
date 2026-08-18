import React from 'react'

const BookingDetails = () => {
  return (
    <div className="space-y-5">

      {/* PROVIDER HEADER */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <img
              src="/avatar.png"
              className="w-10 h-10 rounded-full"
              alt=""
            />
            <div>
              <p className="font-semibold text-indigo-900">Nazrul Islam</p>
              <p className="text-xs text-gray-500">Electrician</p>
            </div>
          </div>

          <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
            Accepted
          </span>
        </div>
      </div>

      {/* APPOINTMENT / INVOICE */}
      <div className="bg-indigo-50 rounded-xl p-4 space-y-3 text-sm">
        <div className="flex gap-2">
          <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
            Jun 10, 2024
          </span>
          <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
            9:41 AM
          </span>
        </div>

        <div className="flex justify-between text-xs">
          <span>Bulb Change</span>
          <span>$300</span>
        </div>

        <div className="flex justify-between font-semibold">
          <span>Grand Total</span>
          <span>$300</span>
        </div>

        <p className="text-xs text-red-500">
          Additional requirement: Bulb should be provided
        </p>
      </div>

      {/* COMPLAINT */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <p className="font-semibold text-indigo-900 text-sm mb-1">Complaint</p>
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

      {/* STATUS FORM */}
      <div className="bg-white rounded-xl p-4 shadow-sm space-y-3 text-xs">
        {[
          "Booking Status",
          "Complaint Status",
          "Payment Status",
          "Accepted / Declined",
          "Service Status",
        ].map((label) => (
          <select
            key={label}
            className="w-full border border-red-300 rounded px-2 py-2"
          >
            <option>{label}</option>
          </select>
        ))}
      </div>

    </div>
  );
}

export default BookingDetails