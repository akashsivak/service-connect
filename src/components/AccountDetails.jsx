import React from 'react';
import { FiArrowDown, FiArrowUp } from "react-icons/fi";


function AccountDetails() {
  return (
    <div className=" bg-grey  rounded-lg p-6 py-10 mt-10 space-y-4">
      {/* Profile & Welcome */}
      <div className="flex items-center space-x-4 py-4">
        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-sm text-gray-600 ">
          <img className='rounded-xl' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s" alt="profile_pic" />
        </div>
        <div>
             <p className="font-semibold text-gray-800">Lasso Kayne</p>
          <p className="text-sm text-gray-500">Welcome back</p>
         
        </div>
      </div>

      {/* Income & Expenditure */}
      <div className="flex justify-between text-sm font-semibold text-gray-700 gap-3">

<div className="bg-[#7E8CED] px-4 py-2 rounded-lg flex items-center space-x-2 w-1/2">
  
  <div className="bg-white p-2 rounded flex items-center justify-center">
    <FiArrowUp className="text-purple-400" />
  </div>

  {/* Text content */}
 <div className="bg-[#7E8CED] px-4 py-2 rounded-lg">
    <p className="text-sm font-semibold text-white">Income</p>
    <p className="text-sm text-white">$21,000</p>
  </div>
</div>
<div className="bg-[#F0B4C4] px-4 py-2 rounded-lg flex items-center space-x-3 w-1/2">
        <div className="bg-white p-2 rounded flex items-center justify-center">
        <FiArrowDown className="text-red-100" />
        </div>
        <div className="bg-[#F0B4C4] text-white py-2 rounded-lg">
          <p>Expenditure</p>
          <p>$11,000</p>
        </div>
        </div>
      </div>

      {/* Virtual Card */}
      <div className="bg-gradient-to-r from-[#827D7D] to-[#AFACAC] text-white rounded-xl p-4 space-y-2">
         <p className="font-semibold text-white-800 pb-4">Lasso Kayne</p>
        <p className="text-sm tracking-widest pb-4 font-bold">4551 5667 8886 7775</p>
        <div className="flex flex-col text-xs">
          <span> Account Balance</span>
          <p>$121,000</p>
        </div>
      </div>
    </div>
  );
}

export default AccountDetails;
