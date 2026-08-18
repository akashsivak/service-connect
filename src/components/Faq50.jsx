import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// Exported FAQ data so it can be reused
export const faqData = {
  General: [
    {
      question: "How do I manage my notifications?",
      answer: "To manage notifications, go to 'Settings,' select 'Notification Settings,' and customize your preferences."
    },
    {
      question: "How do I start a guided meditation session?",
      answer: "Navigate to the meditation section, select your preferred session, and tap 'Start' to begin your guided meditation."
    },
    {
      question: "How do I join a support group?",
      answer: "Go to the Community section, browse available support groups, and tap 'Join' on the group you'd like to be part of."
    },
    {
      question: "How do I manage my notifications?",
      answer: "To manage notifications, go to 'Settings,' select 'Notification Settings,' and customize your preferences."
    },
    {
      question: "Is my data safe and private?",
      answer: "Yes, we use industry-standard encryption and security measures to protect your personal data and ensure your privacy."
    }
  ],
  Account: [
    {
      question: "How do I reset my password?",
      answer: "Go to Settings > Account > Change Password, then follow the prompts to reset your password."
    },
    {
      question: "How do I update my profile?",
      answer: "Navigate to your profile page and tap the edit button to update your information."
    }
  ],
  Payment: [
    {
      question: "What payment methods are accepted?",
      answer: "We accept all major credit cards, debit cards, and popular digital wallets."
    },
    {
      question: "How do I get a refund?",
      answer: "Contact our support team within 30 days of purchase to request a refund."
    }
  ],
  Service: [
    {
      question: "How do I book a service?",
      answer: "Browse available services, select your preferred provider, and choose a convenient time slot."
    },
    {
      question: "Can I reschedule my booking?",
      answer: "Yes, you can reschedule up to 24 hours before your appointment through the My Bookings section."
    }
  ]
};

// Exported FAQItem component so it can be reused
export function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-4 px-4 lg:py-5 lg:px-6 text-left"
      >
        <span className="text-gray-800 text-xs md:text-sm lg:text-lg pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400 flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="px-4 pb-4 lg:px-6 lg:pb-5">
          <p className="text-gray-600 text-xs md:text-sm lg:text-lg leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

// Exported FAQContent component so it can be reused
export function FAQContent() {
  const [activeCategory, setActiveCategory] = useState("General");
  const categories = Object.keys(faqData);

  return (
    <div className="w-full bg-gray-200 flex-1">
      {/* Category Tabs */}
      <div className="flex gap-2 lg:gap-3 p-4 lg:p-6 bg-gray-200 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 lg:px-6 lg:py-3 rounded-full text-xs md:text-sm lg:text-base font-medium whitespace-nowrap transition-colors ${
              activeCategory === category
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-700 border border-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* FAQ Items */}
      <div className="p-4 lg:p-6">
        {faqData[activeCategory].map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
}

// Default export for standalone FAQ page
export default function FAQ() {
  return (
    <div className="w-full min-h-screen bg-white">
      <FAQContent />
    </div>
  );
}