export default function Bookeditem() {
  return (
    <div className=" min-h-screen flex items-center justify-center px-4">
      <div className="relative w-full bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Left dark strip */}
        <div className="absolute left-0 top-0 h-full w-4 bg-[#1f2430] rounded-l-2xl" />

        {/* Close button */}
        <button className="absolute top-4 right-4 text-gray-400 text-2xl">
          ×
        </button>

        {/* Content */}
        <div className="pl-8 pr-6 py-6 space-y-4">

          {/* Title row */}
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-semibold text-[#2b2f4c]">
              Tap Repair
            </h2>
            <button className="text-sm underline text-gray-600">
              View
            </button>
          </div>

          {/* User */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-300" />
            <span className="text-gray-500 text-lg">Keshavan</span>
          </div>

          {/* Status */}
          <p className="text-gray-400 text-lg">Booked</p>

          {/* Date & Time */}
          <div className="flex items-center gap-6 text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border-2 border-orange-400 rounded-sm" />
              <span>March 20, 2021</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border-2 border-yellow-400 rounded-full" />
              <span>09.00 – 10.00 AM</span>
            </div>
          </div>

          {/* Status Button */}
          <button className="w-full mt-6 bg-[#1f2430] text-white py-4 rounded-full text-lg font-medium shadow-md">
            Waiting for Response
          </button>
        </div>
      </div>
    </div>
  );
}
