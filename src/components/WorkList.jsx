import { useState } from "react";
import WorkCard from "./WorkCard";

export default function WorkList() {
  const [activeTab, setActiveTab] = useState("ongoing");

  const works = [
    {
      id: 1,
      category: "Graphic Design",
      title: "Graphic Design Advanced",
      rating: "4.2",
      time: "2 Hrs 36 Mins",
      status: "completed",
    },
    {
      id: 2,
      category: "Graphic Design",
      title: "Advance Diploma in Graphic Design",
      rating: "4.7",
      time: "3 Hrs 28 Mins",
      status: "completed",
    },
    {
      id: 3,
      category: "Digital Marketing",
      title: "Setup your Graphic Design",
      rating: "4.2",
      time: "4 Hrs 05 Mins",
      status: "ongoing",
    },
    {
      id: 4,
      category: "Web Development",
      title: "Web Developer Concepts",
      rating: "4.7",
      time: "5 Hrs 18 Mins",
      status: "ongoing",
    },
  ];

  const filteredWorks = works.filter(
    (item) => item.status === activeTab
  );

  return (
    <div className="px-4 space-y-4">

      {/* TOGGLE */}
      <div className="flex bg-gray-300 rounded-full p-1">
        <button
          onClick={() => setActiveTab("ongoing")}
          className={`flex-1 py-2 rounded-full text-sm font-medium transition ${
            activeTab === "ongoing"
              ? "bg-black text-white"
              : "text-gray-600"
          }`}
        >
          Ongoing
        </button>

        <button
          onClick={() => setActiveTab("completed")}
          className={`flex-1 py-2 rounded-full text-sm font-medium transition ${
            activeTab === "completed"
              ? "bg-black text-white"
              : "text-gray-600"
          }`}
        >
          Completed
        </button>
      </div>

      {/* LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredWorks.map((work) => (
          <WorkCard
            key={work.id}
            {...work}
            showTick={activeTab === "completed"}
          />
        ))}
      </div>
    </div>
  );
}
