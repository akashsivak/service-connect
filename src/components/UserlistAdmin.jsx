import React from "react";
import { FaPlus, FaChevronDown } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";

const users = [
  {
    id: 1,
    name: "Samanta William",
    userId: "#123456789",
    date: "March 25, 2021",
    services: 2,
    location: "Jakarta",
    status: "Not Active",
  },
  {
    id: 2,
    name: "Tony Soap",
    userId: "#123456789",
    date: "March 25, 2021",
    services: 8,
    location: "Jakarta",
    status: "Active",
  },
  {
    id: 3,
    name: "Karen Hope",
    userId: "#123456789",
    date: "March 25, 2021",
    services: 10,
    location: "Jakarta",
    status: "Active",
  },
];

const UserlistAdmin = () => {
  return (
    <div className="w-full max-w-300 mx-auto p-6">

      {/* ===== TOP BAR ===== */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        {/* SEARCH */}
        <div className="relative w-full md:max-w-sm">
          <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-700" />
          <input
            type="text"
            placeholder="Search here..."
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white shadow-sm outline-none text-sm"
          />
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2 border border-indigo-600 rounded-full text-indigo-600 text-sm font-medium">
            Newest <FaChevronDown />
          </button>

          <button className="flex items-center gap-2 px-5 py-2 bg-indigo-600 rounded-full text-white text-sm font-medium">
            <FaPlus /> New User
          </button>
        </div>
      </div>

      {/* ===== TABLE WRAPPER ===== */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

        {/* TABLE HEADER */}
        <div className="
          grid grid-cols-9
  gap-4 px-6 py-4 text-sm font-semibold text-indigo-700 border-b
  min-w-[900px]
        ">
          <input type="checkbox" />
          <span>Name</span>
          <span className="">ID</span>
          <span className="">Date</span>
          <span className="">Total Services</span>
          <span className="">Location</span>
          <span className="">Contact</span>
          <span>Status</span>
          <span className="">Action</span>
        </div>

        {/* TABLE ROWS */}
        {users.map((user) => (
          <div
            key={user.id}
            className="
              grid grid-cols-9
    gap-4 px-6 py-4 text-sm items-center border-b
    hover:bg-gray-50 transition
    min-w-[900px]
            "
          >
            <input type="checkbox" />

            <span className="font-medium ">{user.name}</span>

            <span className=" text-indigo-600 whitespace-nowrap">
              {user.userId}
            </span>

            <span className=" text-gray-500 ">
              {user.date}
            </span>

            <span className="">
              {user.services}
            </span>

            <span className="">
              {user.location}
            </span>

            <span className="lg:flex gap-2">
              📞 ✉️
            </span>

            <span
              className={`px-3 py-1 rounded-full text-xs w-fit
                ${
                  user.status === "Active"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-500"
                }
              `}
            >
              {user.status}
            </span>

            <span className=" lg:block cursor-pointer">⋮</span>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="flex justify-between items-center text-xs text-gray-500 mt-4">
        <span>Showing 1–5 from 100 data</span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded-full bg-indigo-600 text-white">1</button>
          <button className="px-3 py-1 rounded-full border">2</button>
          <button className="px-3 py-1 rounded-full border">3</button>
        </div>
      </div>
    </div>
  );
};

export default UserlistAdmin;
