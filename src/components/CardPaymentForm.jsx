import React, { useState } from "react";
import { FaCircleArrowRight } from "react-icons/fa6";

const CardPaymentForm = () => {
  const [form, setForm] = useState({
    name: "Belinda C. Cullen",
    number: "**** **65 8765 3456",
    expiry: "12/28",
    cvv: "***",
  });

  return (
   <div className="w-full min-h-screen bg-transparent flex flex-col gap-2 px-6 py-6">
      
      {/* Sample Card Preview */}
      <div className=" bg-black text-white rounded-xl p-8 mb-6 overflow-hidden w-full max-w-md shadow-lg shadow-black/30">
        <div className="text-lg tracking-widest mb-2">1234 5678 8765 0876</div>
        <div className="flex justify-between text-sm">
          <span>12/28</span>
          <span>TIMMY C. HERNANDEZ</span>
        </div>
      </div>

      {/* Form Fields */}
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Card Name*</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Card Number*</label>
          <input
            type="text"
            value={form.number}
            onChange={(e) => setForm({ ...form, number: e.target.value })}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block text-sm font-medium text-gray-700">Expiry Date*</label>
            <input
              type="text"
              value={form.expiry}
              onChange={(e) => setForm({ ...form, expiry: e.target.value })}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="w-1/2">
            <label className="block text-sm font-medium text-gray-700">CVV*</label>
            <input
              type="password"
              value={form.cvv}
              onChange={(e) => setForm({ ...form, cvv: e.target.value })}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="relative w-full bg-black text-white text-sm font-medium py-2 rounded-full transition">
          <span className="flex justify-center">Add New Card</span>
            <FaCircleArrowRight className="absolute right-4 top-1/2 transform -translate-y-1/2 h-4 w-4" />
        </button>

      </form>
    </div>
  );
};

export default CardPaymentForm;
