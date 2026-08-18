import React from 'react'
import { Mail, Calendar, ChevronDown } from "lucide-react";


const Select = ({ placeholder }) => {
  return (
    <div className="relative">
      <select className="w-full h-11 rounded-lg border border-gray-200 px-4 text-sm appearance-none focus:ring-2 focus:ring-indigo-500">
        <option>{placeholder}</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>
      <ChevronDown
        size={16}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
    </div>
  );
};


const PhoneInput = () => {
  return (
    <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 h-11">
      <img
        src="https://flagcdn.com/w20/us.png"
        alt="flag"
        className="w-5 h-5"
      />
      <span className="text-sm text-gray-600">(+1)</span>
      <input
        type="text"
        placeholder="724-848-1225"
        className="flex-1 outline-none text-sm"
      />
    </div>
  );
};


const Input = ({ placeholder, icon }) => {
  return (
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </span>
      )}
      <input
        type="text"
        placeholder={placeholder}
        className={`w-full h-11 rounded-lg border border-gray-200 px-4 text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${
          icon ? "pl-10" : ""
        }`}
      />
    </div>
  );
};


const StudentForm = () => {
  return (
   <>
   
     <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      
      {/* Header */}
      <div className="bg-indigo-600 px-6 py-3">
        <h3 className="text-white font-semibold">
          Service Provider Details
        </h3>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* LEFT – Photo Upload */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Photo <span className="text-red-500">*</span>
            </label>

            <div className="mt-2 flex items-center justify-center border-2 border-dashed border-indigo-300 rounded-lg h-40 text-center text-sm text-gray-400 cursor-pointer hover:bg-indigo-50 transition">
              <span>
                Drag and drop or <br />
                <span className="text-indigo-600 font-medium">
                  click here to select file
                </span>
              </span>
            </div>
          </div>

          {/* RIGHT – Form Fields */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Input placeholder="Full Name" />
            <Input placeholder="Address" />

            <Input
              placeholder="Date of Birth"
              icon={<Calendar size={16} />}
            />

            <Input
              placeholder="Email"
              icon={<Mail size={16} />}
            />

            <PhoneInput />

            <Select placeholder="Gender" />

            <Input placeholder="House Name" />
            <Input placeholder="Land mark" />
            <Input placeholder="Pin code" />
            <Input placeholder="District" />
            <Input placeholder="State" />

          </div>
        </div>
      </div>
    </div>
   
   </>
  )
}

export default StudentForm