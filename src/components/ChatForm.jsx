import { useState } from 'react';
import { MicrophoneIcon, PaperAirplaneIcon, PaperClipIcon } from '@heroicons/react/24/solid';

export default function ChatForm({ onSend }) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSend(message);
      setMessage('');
    }
  };

  return (
    <div className="flex items-center p-4">
      <div className="flex items-center w-full border rounded-full px-3 py-2 bg-gray-50">
        
        <input
          type="text"
          placeholder="Message"
          className="flex-1 bg-transparent focus:outline-none px-2"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        {/* File uploader */}
        <button type="button" className="mx-1">
          <PaperClipIcon className="w-6 h-6 text-gray-600 cursor-pointer" />
        </button>

        {/* Toggle mic/send */}
        {message.trim() ? (
          <button onClick={handleSend} className="mx-1">
            <PaperAirplaneIcon className="w-6 h-6 text-blue-500 rotate-45" />
          </button>
        ) : (
          <MicrophoneIcon className="w-6 h-6 text-gray-600 cursor-pointer " />
        )}
      </div>
    </div>
  );
}
