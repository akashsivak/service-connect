import React, { useState } from 'react';
import { MdLocationPin } from "react-icons/md";

function ServiceLeadDetails() {
  const [activeTab, setActiveTab] = useState('request');

  return (
    <div className="max-w-md md:max-w-2xl lg:max-w-7xl mx-auto rounded-lg py-6 md:py-10 px-4 md:px-8 mt-10">
      
      {/* Profile */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gray-300 overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s"
            alt="profile_pic"
          />
        </div>

        <div>
          <p className="font-semibold text-gray-800 text-base md:text-lg">
            Nazrul Islam
          </p>
          <p className="text-sm md:text-base font-medium text-gray-700 flex items-center gap-1">
            <MdLocationPin className="text-lg md:text-xl" />
            North Paravoor, Eravam
          </p>
        </div>
      </div>

      {/* Booking ID */}
      <p className="text-sm md:text-base text-gray-500 mb-6">
        <span className="font-semibold">Booking Id:</span> 12aa21w
      </p>

      {/* Tabs Container */}
      <div className="bg-gray-100 rounded-3xl p-5 md:p-8 shadow-xl">
        {/* Tabs */}
        <div className="flex mb-6 border-b border-gray-300">
          <button
            className={`w-1/2 py-2 text-sm md:text-base font-semibold ${
              activeTab === 'request'
                ? 'text-gray-800 border-b-2 border-[#6C277A]'
                : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('request')}
          >
            Request
          </button>

          <button
            className={`w-1/2 py-2 text-sm md:text-base font-semibold ${
              activeTab === 'address'
                ? 'text-gray-800 border-b-2 border-[#6C277A]'
                : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('address')}
          >
            Address
          </button>
        </div>

        {/* Request Tab */}
        {activeTab === 'request' ? (
          <div className="space-y-4 text-sm md:text-base text-gray-700">
            <p>
              <span className="font-semibold">Title:</span> Bulb Change
            </p>

            <p className="whitespace-pre-line leading-relaxed">
              <span className="font-semibold">Description:</span>{' '}
              Bulb Change sadsdsad asafas
              asdasd
              asdasdasdasdad
              asdasdasd
            </p>

            {/* Images */}
            <div>
              <p className="font-semibold mb-2">Images & Videos</p>
              <div className="flex gap-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gray-300 flex items-center justify-center text-xs md:text-sm text-gray-600"
                  >
                    Img {i}
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="mt-6">
              <p className="font-semibold mb-3">Availability</p>

              {['From', 'To'].map((label, idx) => (
                <div key={idx} className="flex items-center gap-3 mb-3">
                  <p className="w-10">{label}</p>
                  <div className="bg-white rounded-lg p-3 border flex-1">
                    Jun 10, 2024
                  </div>
                  <div className="bg-white rounded-lg p-3 border flex-1">
                    9:41 AM
                  </div>
                </div>
              ))}
            </div>

            {/* Decline */}
            <button className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 md:py-3 rounded-lg text-sm md:text-base">
              Decline
            </button>
          </div>
        ) : (
          /* Address Tab */
          <div className="space-y-3 text-sm md:text-base text-gray-700 py-6">
            <p><span className="font-semibold">House Name:</span> Green Villa</p>
            <p><span className="font-semibold">Street:</span> Eravam Road</p>
            <p><span className="font-semibold">City:</span> North Paravoor</p>
            <p><span className="font-semibold">Pincode:</span> 683513</p>
            <p><span className="font-semibold">Landmark:</span> Near Eravam Temple</p>
          </div>
        )}
      </div>

      {/* Call Button */}
      <div className="px-4 md:px-10">
        <button className="mt-8 w-full bg-[#2D6E6B] hover:bg-green-600 text-white font-semibold py-2 md:py-3 rounded-full text-sm md:text-base shadow-lg shadow-green-600/30">
          Call
        </button>
      </div>
    </div>
  );
}

export default ServiceLeadDetails;
