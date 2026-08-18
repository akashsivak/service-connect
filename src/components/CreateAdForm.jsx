import { useState } from "react";
import mountain_img from "../assets/mountain.png";

const CreateAdForm = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="max-w-screen mx-auto w-full p-4 sm:p-6 space-y-6">
      
      {/* Heading (LEFT ONLY) */}
      <h2 className="w-full text-xl sm:text-2xl font-bold text-gray-800 text-left">
        Choose Ad Type
      </h2>

      {/* Centered Content */}
      <div className="flex flex-col items-center space-y-6">

        {/* Banner Ads */}
        <div className="relative w-full h-24 sm:h-28 md:h-72">
          <img
            src={mountain_img}
            alt="Banner Ads"
            className="w-full h-full object-cover rounded-2xl shadow-md"
          />
          <div className="absolute inset-0 flex flex-col justify-between p-3 text-white font-semibold">
            <span className="text-sm sm:text-base">Banner Ads</span>
            <span className="text-xs sm:text-sm text-right">
              Rs : 350 / month
            </span>
          </div>
        </div>

        {/* Card Ads */}
        <div className="relative w-40 sm:w-52 h-28 sm:h-32">
          <img
            src={mountain_img}
            alt="Card Ads"
            className="w-full h-full object-cover rounded-xl shadow-md"
          />
          <div className="absolute inset-0 flex flex-col justify-between p-3 text-white font-semibold text-xs sm:text-sm">
            <span>CARD Ads</span>
            <span className="text-right">Rs : 150 / month</span>
          </div>
        </div>

        {/* Popup Ads Button */}
        <button
          onClick={() => setShowPopup(true)}
          className="
            relative
            bg-black text-white
            rounded-xl
            px-4 py-3
            font-semibold
            shadow-md
            w-full md:w-1/2
            text-sm sm:text-base
            h-16 md:h-20
          "
        >
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            Popup Ads
          </span>

          <span className="absolute right-4 bottom-3 text-sm text-gray-500">
            Rs : 150 / month
          </span>
        </button>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowPopup(false)}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-bold mb-2">
                Popup Ad Preview
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                This is how your popup ad will appear in the middle of the screen.
              </p>

              <div className="w-full h-36 sm:h-44 bg-black rounded-lg mb-4" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-semibold">
                  Rs : 150 / month
                </span>

                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => setShowPopup(false)}
                    className="px-4 py-2 bg-gray-200 rounded-md text-sm"
                  >
                    Close
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm">
                    Use This Ad
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateAdForm;
