import React from 'react';
import { FiWifi, FiMoreVertical } from "react-icons/fi";
import { BsShopWindow } from "react-icons/bs";

function TransactionList() {
  const transactions = [
    { name: 'Sri Rajan', date: '22 September 2021', amount: '$22' },
    { name: 'Sofiya', date: '14 September 2021', amount: '$120' },
    { name: 'Sri Rajan', date: '22 September 2021', amount: '$22' },
  ];

  return (
    <div className="w-full mx-auto  rounded-lg p-6 space-y-4 md:py-10 md:mt-20">
      {/* Heading with 3 dots */}
      <div className="flex justify-between items-center">
        <h3 className="text-md font-semibold text-gray-500">Transactions</h3>
        <FiMoreVertical className="text-gray-500 cursor-pointer" />
      </div>

      {transactions.map((tx, index) => (
        <div key={index} className="flex items-center  pb-2">
          {/* Transaction tab */}
          <div className="bg-white shadow-xl rounded-2xl p-3 border flex items-center space-x-3 w-full">
            
            {/* Conditional icon */}
            <div className=" p-2 rounded-full flex items-center justify-center">
              {tx.name === "Sofiya" ? (
                <FiWifi className="text-blue-800 text-xl" />
              ) : (
                <BsShopWindow className="text-blue-800 text-xl" />
              )}
            </div>

            {/* Details */}
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-500">{tx.name}</p>
              <p className="text-sm  text-gray-700">{tx.date}</p>
            </div>

            {/* Amount inside tab */}
            <p className="text-sm font-semibold text-red-400">{tx.amount}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;
