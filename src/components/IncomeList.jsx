import React from 'react'
import { FiEdit } from "react-icons/fi";

const incomeData = [
  { id: 1, type: "Franchisee Registration", split: "Percentage", company: "100%", franchisee: "0%", dealer: "0%", provider: "0%" },
  { id: 2, type: "Service Registration", split: "Percentage", company: "100%", franchisee: "0%", dealer: "0%", provider: "0%" },
  { id: 3, type: "Banner Ads", split: "Percentage", company: "100%", franchisee: "0%", dealer: "0%", provider: "0%" },
  { id: 4, type: "Card Ads", split: "Percentage", company: "100%", franchisee: "0%", dealer: "0%", provider: "0%" },
  { id: 5, type: "Popup Ads", split: "Percentage", company: "100%", franchisee: "0%", dealer: "0%", provider: "0%" },
  { id: 6, type: "Boost Profile", split: "Percentage", company: "100%", franchisee: "0%", dealer: "0%", provider: "0%" },
  { id: 7, type: "Service Commission", split: "Percentage", company: "4%", franchisee: "4%", dealer: "2%", provider: "90%" },
  { id: 8, type: "Lead Commission", split: "Percentage", company: "100%", franchisee: "0%", dealer: "0%", provider: "0%" },
];
const IncomeList = () => {
  return (
    <div className="bg-[#f5f6ff] min-h-screen p-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-6xl mx-auto overflow-x-auto">

        <table className="w-full text-sm text-gray-700">
          
          {/* HEADER */}
          <thead className="border-b text-gray-500">
            <tr>
              <th className="p-3 text-left">Sl.No</th>
              <th className="p-3 text-left">Income Type</th>
              <th className="p-3 text-left">Split Type</th>
              <th className="p-3 text-center">Company</th>
              <th className="p-3 text-center">Franchisee</th>
              <th className="p-3 text-center">Dealer</th>
              <th className="p-3 text-center">Service Provider</th>
              <th className="p-3"></th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {incomeData.map((row) => (
              <tr
                key={row.id}
                className="border-b last:border-none hover:bg-gray-50 transition"
              >
                <td className="p-3">{row.id}</td>
                <td className="p-3">{row.type}</td>
                <td className="p-3">{row.split}</td>
                <td className="p-3 text-center">{row.company}</td>
                <td className="p-3 text-center">{row.franchisee}</td>
                <td className="p-3 text-center">{row.dealer}</td>
                <td className="p-3 text-center">{row.provider}</td>
                <td className="p-3 text-center">
                  <FiEdit className="cursor-pointer" />
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default IncomeList