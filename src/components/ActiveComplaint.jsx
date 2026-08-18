import React, { useState } from "react";
import { FiUser, FiX } from "react-icons/fi";

function ActiveComplaint() {
  const [activeTab, setActiveTab] = useState("active");

  const complaints = [
    {
      title: "Tap Repair",
      customer: "Rose",
      bookingId: "Booking Id",
      status: "Dispute Status",
    },
    {
      title: "Tap Repair",
      customer: "Rose",
      bookingId: "Booking Id",
      status: "Dispute Status",
    }
  ];

  return (
    <div className="w-full p-4 md:p-6 lg:p-8 rounded-xl flex flex-col items-center">
      
      {/* Tabs */}
      <div className="flex bg-[#7b6f6a] rounded-full p-1 mb-6 w-full md:w-2/3 ">
        <button
          onClick={() => setActiveTab("active")}
          className={`flex-1 py-2 md:py-3 rounded-full text-sm md:text-base font-semibold transition
            ${
              activeTab === "active"
                ? "bg-white text-purple-700"
                : "text-white"
            }`}
        >
          Active
        </button>

        <button
          onClick={() => setActiveTab("completed")}
          className={`flex-1 py-2 md:py-3 rounded-full text-sm md:text-base font-semibold transition
            ${
              activeTab === "completed"
                ? "bg-white text-purple-700"
                : "text-white"
            }`}
        >
          Completed
        </button>
      </div>

      {/* Active Complaints */}
      {activeTab === "active" && (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-6xl">
    {complaints.map((c, index) => (
      <div
        key={index}
        className="relative bg-white rounded-2xl shadow-lg overflow-hidden"
      >
        <div className="absolute left-0 top-0 h-full w-5 bg-[#0f4c6f]" />

        <div className="p-4 md:p-6 pl-8 md:pl-10 space-y-4">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="flex gap-3 items-center flex-wrap">
              <h3 className="text-base md:text-lg lg:text-xl font-semibold text-[#2e2e6f]">
                {c.title}
              </h3>
              <button className="text-sm md:text-base text-gray-600 underline">
                View
              </button>
            </div>
            <FiX className="text-gray-400 cursor-pointer text-lg" />
          </div>

          {/* Customer */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-purple-300 rounded-full flex items-center justify-center">
              <FiUser className="text-white text-sm md:text-base" />
            </div>
            <span className="text-gray-700 text-sm md:text-base">
              {c.customer}
            </span>
          </div>

          <p className="text-sm md:text-base text-gray-400">{c.bookingId}</p>
          <p className="text-sm md:text-base text-gray-400">{c.status}</p>

          <button className="w-full mt-3 py-2 md:py-3 rounded-full bg-gradient-to-r from-gray-900 to-gray-700 text-white text-sm md:text-base font-semibold">
            Chat / Call
          </button>
        </div>
      </div>
    ))}
  </div>
)}

      {/* Completed */}
      {activeTab === "completed" && (
        <div className="text-center text-gray-500 text-sm md:text-base py-12">
          No completed complaints yet.
        </div>
      )}
    </div>
  );
}

export default ActiveComplaint;
