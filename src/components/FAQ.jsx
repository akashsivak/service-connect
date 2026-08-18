import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const [open, setOpen] = useState(0);

  const faqs = [
    {
      q: "How do I manage my notifications?",
      a: "To manage notifications, go to settings and customize alerts.",
    },
    {
      q: "How do I start a guided meditation?",
      a: "Select a session from the meditation section.",
    },
    {
      q: "How do I join support group?",
      a: "Select a session from the meditation section.",
    },
    {
      q: "How do I manage notification?",
      a: "Select a session from the meditation section.",
    },
  ];

  return (
    <div className="space-y-3">
      {faqs.map((f, i) => (
        <div key={i} className="bg-white p-4 rounded-2xl shadow-sm">
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="w-full flex justify-between text-left"
          >
            <span className="text-sm font-medium">{f.q}</span>
            <ChevronDown
              className={`${open === i ? "rotate-180" : ""} transition`}
            />
          </button>

          {open === i && (
            <p className="mt-2 text-sm text-gray-500">{f.a}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQ;
