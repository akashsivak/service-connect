import { useState } from "react";
import { FAQContent } from "./Faq50";
import { ContactUsContent } from "./ContactUs51";

export default function HelpCenter({ defaultTab = "FAQ" }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div className="w-full min-h-screen bg-gray-200 flex flex-col">
      {/* Main Tabs - FAQ & Contact Us */}
      <div className="flex border-b border-gray-200 bg-white">
        <button
          onClick={() => setActiveTab("FAQ")}
          className={`flex-1 py-3 lg:py-4 text-center text-sm md:text-base lg:text-lg font-medium transition-colors ${
            activeTab === "FAQ"
              ? "text-gray-900 border-b-2 border-gray-900 bg-gray-200"
              : "text-gray-500"
          }`}
        >
          FAQ
        </button>
        <button
          onClick={() => setActiveTab("CONTACT US")}
          className={`flex-1 py-3 lg:py-4 text-center text-sm md:text-base lg:text-lg font-medium transition-colors ${
            activeTab === "CONTACT US"
              ? "text-gray-900 border-b-2 border-gray-900 bg-gray-200"
              : "text-gray-500"
          }`}
        >
          CONTACT US
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "FAQ" ? <FAQContent /> : <ContactUsContent />}
    </div>
  );
}