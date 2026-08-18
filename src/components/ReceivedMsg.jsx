import React from 'react';


export default function ReceivedMsg({ text, time }) {
  return (
    
    <div className="flex flex-col items-start mb-2">
      

      <div className="bg-gray-800 text-white px-4 py-2 rounded-2xl max-w-xs">
        {text}helloo
      </div>
      <span className="text-xs text-gray-500 mt-1">{time}</span>
    </div>
  );
}
