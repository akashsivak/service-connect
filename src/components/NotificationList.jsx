import React from "react";
import { HiOutlineViewGrid } from "react-icons/hi";
import { HiOutlineCreditCard } from "react-icons/hi2";
import { RiCoupon2Line } from "react-icons/ri";
import { IoCardOutline, IoPersonRemoveOutline } from "react-icons/io5";

function NotificationList() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-[320px] md:w-[420px] lg:w-[480px] bg-[#F5F6FA] rounded-3xl p-5 md:p-7 lg:p-8 shadow-lg">

        {/* Today */}
        <p className="text-sm md:text-base text-gray-500 mb-3 md:mb-4">
          Today
        </p>

        {/* Notifications */}
        <div className="space-y-3 md:space-y-4 mb-6">
          {/* Item */}
          <div className="bg-white rounded-2xl p-4 md:p-5 flex gap-4 md:gap-5 shadow-sm">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-300 flex items-center justify-center">
              <HiOutlineViewGrid size={18} className="text-white md:text-xl" />
            </div>
            <div>
              <p className="text-sm md:text-base font-semibold text-black">
                New Category Course!
              </p>
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                New the 3D Design Course is Available.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 md:p-5 flex gap-4 md:gap-5 shadow-sm">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black flex items-center justify-center">
              <IoCardOutline size={18} className="text-white md:text-xl" />
            </div>
            <div>
              <p className="text-sm md:text-base font-semibold text-black">
                New Category Course!
              </p>
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                New the 3D Design Course is Available.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 md:p-5 flex gap-4 md:gap-5 shadow-sm">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-200 flex items-center justify-center">
              <RiCoupon2Line size={18} className="text-gray-700 md:text-xl" />
            </div>
            <div>
              <p className="text-sm md:text-base font-semibold text-black">
                Today’s Special Offers
              </p>
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                You have made a course payment.
              </p>
            </div>
          </div>
        </div>

        {/* Yesterday */}
        <p className="text-sm md:text-base text-gray-500 mb-3 md:mb-4">
          Yesterday
        </p>

        <div className="bg-white rounded-2xl p-4 md:p-5 flex gap-4 md:gap-5 shadow-sm mb-6">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-200 flex items-center justify-center">
            <HiOutlineCreditCard size={18} className="text-gray-700 md:text-xl" />
          </div>
          <div>
            <p className="text-sm md:text-base font-semibold text-black">
              Credit Card Connected!
            </p>
            <p className="text-xs md:text-sm text-gray-500 mt-1">
              Credit Card has been linked.
            </p>
          </div>
        </div>

        {/* Date */}
        <p className="text-sm md:text-base text-gray-500 mb-3 md:mb-4">
          Nov 20, 2022
        </p>

        <div className="bg-white rounded-2xl p-4 md:p-5 flex gap-4 md:gap-5 shadow-sm">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-200 flex items-center justify-center">
            <IoPersonRemoveOutline size={18} className="text-gray-700 md:text-xl" />
          </div>
          <div>
            <p className="text-sm md:text-base font-semibold text-black">
              Account Setup Successful!
            </p>
            <p className="text-xs md:text-sm text-gray-500 mt-1">
              Your account has been created.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default NotificationList;
