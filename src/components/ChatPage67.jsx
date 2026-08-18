import React, { useState } from "react";
import { Paperclip, Mic } from "lucide-react";

const chatMessages = [
  {
    id: 1,
    sender: "other",
    text: "Hi, Nicholas Good Evening 😊",
    time: "10:45",
  },
  {
    id: 2,
    sender: "other",
    text: "How was your UI/UX Design Course Like.? 😀",
    time: "12:45",
  },
  {
    id: 3,
    sender: "me",
    text: "Hi, Morning too Ronald",
    time: "15:29",
  },
  {
    id: 4,
    sender: "me",
    text: "",
    time: "15:52",
    images: ["/placeholder1.jpg", "/placeholder2.jpg"],
  },
  {
    id: 5,
    sender: "other",
    text: "Hello, i also just finished the Sketch Basic ⭐⭐⭐⭐",
    time: "15:29",
  },
  {
    id: 6,
    sender: "other",
    text: "OMG, This is Amazing..",
    time: "13:59",
  },
];

function ChatBubble({ message }) {
  const isMe = message.sender === "me";

  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[75%] md:max-w-[65%] lg:max-w-[55%] ${
          isMe
            ? "bg-[#2e2e38] text-white rounded-2xl rounded-br-sm"
            : "bg-gray-200 text-gray-800 rounded-2xl rounded-bl-sm"
        }`}
      >
        {/* Images */}
        {message.images && message.images.length > 0 && (
          <div className="flex gap-2 p-2">
            {message.images.map((img, index) => (
              <div
                key={index}
                className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gray-800 rounded-lg"
              />
            ))}
          </div>
        )}

        {/* Text */}
        {message.text && (
          <p className="px-4 py-2 text-sm md:text-base lg:text-lg">
            {message.text}
          </p>
        )}

        {/* Time */}
        <p
          className={`text-[10px] md:text-xs lg:text-sm px-4 pb-2 ${
            isMe ? "text-gray-300" : "text-gray-500"
          } text-right`}
        >
          {message.time}
        </p>
      </div>
    </div>
  );
}

export default function ChatPage() {
  const [message, setMessage] = useState("");

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Date Indicator */}
      <div className="flex justify-center py-4">
        <span className="px-4 py-1 md:px-5 md:py-1.5 lg:px-6 lg:py-2 bg-gray-200 text-gray-600 text-xs md:text-sm lg:text-base rounded-full font-medium">
          Today
        </span>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 lg:px-8 pb-4 min-h-0">
        {chatMessages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
      </div>

      {/* Message Input */}
      <div className="border-t border-gray-200 bg-white p-3 md:p-4 lg:p-5 flex-shrink-0">
        <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
          {/* Input Field */}
          <div className="flex-1 flex items-center bg-gray-100 rounded-full px-4 py-2 md:px-5 md:py-3 lg:px-6 lg:py-3">
            <input
              type="text"
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm md:text-base lg:text-lg text-gray-700 placeholder-gray-400"
            />
            <button className="p-1 text-gray-400 hover:text-gray-600">
              <Paperclip className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" />
            </button>
          </div>

          {/* Send Button */}
          <button className="p-3 md:p-4 lg:p-5 bg-[#2e2e38] rounded-full text-white hover:bg-gray-700 transition-colors">
            <Mic className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" />
          </button>
        </div>
      </div>
    </div>
  );
}
