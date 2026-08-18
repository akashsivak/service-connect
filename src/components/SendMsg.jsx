export default function SendMsg({ text, time }) {
  return (
    <div className="flex flex-col items-end mb-2">
      <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-xs">
        {text} hey 
      </div>
      <span className="text-xs text-gray-500 mt-1">{time}</span>
    </div>
  );
}
