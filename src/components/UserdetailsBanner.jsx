import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Detail = ({ icon, label, value }) => (
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center">
      {icon}
    </div>
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-sm font-medium text-gray-700">{value}</p>
    </div>
  </div>
);

const UserdetailsBanner = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden w-full max-w-2xl">

      {/* TOP BANNER */}
      <div className="relative h-28 bg-indigo-600">
        <div className="absolute right-28 bottom-0 w-24 h-16 bg-orange-400 rounded-t-xl" />
        <div className="absolute right-6 bottom-0 w-28 h-20 bg-yellow-400 rounded-t-xl" />
      </div>

      {/* CONTENT */}
      <div className="relative px-6 pb-6">

        {/* AVATAR */}
        <div className="absolute -top-12 left-6">
          <div className="w-24 h-24 rounded-full bg-indigo-200 border-4 border-white" />
        </div>

        {/* NAME */}
        <div className="pt-14">
          <h3 className="text-xl font-semibold text-indigo-900">
            Karen Hope
          </h3>
          <p className="text-sm text-gray-500">User</p>
        </div>

        {/* DETAILS */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          <Detail
            icon={<FaMapMarkerAlt />}
            label="Location"
            value="Jakarta, Indonesia"
          />

          <Detail
            icon={<FaMapMarkerAlt />}
            label="Address"
            value="Jakarta, Indonesia"
          />

          <Detail
            icon={<FaPhoneAlt />}
            label="Phone"
            value="+12 345 6789 0"
          />

          <Detail
            icon={<FaEnvelope />}
            label="Email"
            value="Hope@mail.com"
          />

        </div>
      </div>
    </div>
  );
};

export default UserdetailsBanner;
