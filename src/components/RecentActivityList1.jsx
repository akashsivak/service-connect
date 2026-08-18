import React, { useState } from "react";

const RecentActivityList = () => {
  const data = [
    { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s", name: "Papaya", activity: "Booking status changed", time: "2 hours ago" },
    { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s", name: "Papaya", activity: "Booking status changed", time: "2 hours ago" },
    { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s", name: "Papaya", activity: "Booking status changed", time: "2 hours ago" },
    { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s", name: "Papaya", activity: "Booking status changed", time: "2 hours ago" },
    { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s", name: "Papaya", activity: "Booking status changed", time: "2 hours ago" },
    { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s", name: "Papaya", activity: "Booking status changed", time: "2 hours ago" },
    { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s", name: "Papaya", activity: "Booking status changed", time: "2 hours ago" },
    { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf5TSoWMiq8TBQU6fwt7zPjTgE5KcQXrhOtQ&s", name: "Papaya", activity: "Booking status changed", time: "2 hours ago" }
  ];

  const VISIBLE_COUNT = 5;
  const [showAll, setShowAll] = useState(false);

  const visibleData = showAll ? data : data.slice(0, VISIBLE_COUNT);

  return (
      <div className="bg-white rounded-xl w-full">
        
        <div className="flex items-center justify-between px-4 py-3 ">
          <h3 className="font-semibold text-md">Recent Activity</h3>

          {data.length > VISIBLE_COUNT && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-blue-800 text-sm font-semibold hover:underline"
            >
              {showAll ? "See less" : "See more"}
            </button>
          )}
        </div>

        
        <div className="pb-4">
          {visibleData.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-[#968163] rounded-xl gap-4 mb-3 text-white mx-2 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.profile_pic}
                  alt={item.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm">{item.activity}</p>
                </div>
              </div>
              <span className="text-sm">{item.time}</span>
            </div>
          ))}
        </div>

      </div>
  );
};

export default RecentActivityList;
