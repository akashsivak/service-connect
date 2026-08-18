import { useState } from "react";
import ServiceItem from "../components/ServiceItem";

export default function ServiceList() {
  const [activeTab, setActiveTab] = useState("Ongoing");

  const services = [
    {
      category: "Graphic Design",
      title: "Graphic Design Advanced",
      rating: 4.2,
    },
    {
      category: "Graphic Design",
      title: "Advance Diploma in Graphic Design",
      rating: 4.7,
    },
    {
      category: "Digital Marketing",
      title: "Setup your Graphic Design",
      rating: 4.2,
    },
    {
      category: "Web Development",
      title: "Web Developer Concepts",
      rating: 4.5,
    },
  ];

  return (
    <div className="space-y-4 px-3">
      {/* Toggle Buttons */}
      <div className="flex gap-2 bg-gray-300 rounded-full p-1 w-full">
        <button
          onClick={() => setActiveTab("Ongoing")}
          className={`flex-1 px-8 py-3 rounded-full font-medium text-base transition-all ${
            activeTab === "Ongoing"
              ? "bg-gray-600 text-white"
              : "bg-transparent text-gray-700"
          }`}
        >
          Ongoing
        </button>
        <button
          onClick={() => setActiveTab("Completed")}
          className={`flex-1 px-8 py-3 rounded-full font-medium text-base transition-all ${
            activeTab === "Completed"
              ? "bg-white text-gray-900"
              : "bg-transparent text-gray-700"
          }`}
        >
          Completed
        </button>
      </div>

      {/* Services List */}
      {services.map((service, index) => (
        <ServiceItem key={index} {...service} />
      ))}
    </div>
  );
}
