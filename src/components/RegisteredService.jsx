import { Pencil, ChevronDown } from "lucide-react";

export default function RegisteredService() {
  return (
    <div className="w-full bg-neutral-200 py-6 px-4 flex justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md flex items-center justify-between px-4 sm:px-6 py-4">

        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Avatar Group */}
          <div className="relative w-14 h-14">
            <img
              src="https://i.pravatar.cc/100?img=1"
              alt="User 1"
              className="w-10 h-10 rounded-full border-2 border-white absolute top-0 left-0"
            />
            <img
              src="https://i.pravatar.cc/100?img=2"
              alt="User 2"
              className="w-10 h-10 rounded-full border-2 border-white absolute bottom-0 right-0"
            />
          </div>

          {/* Text */}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                House Electrical
              </h3>
              <Pencil className="w-4 h-4 text-slate-500 cursor-pointer" />
            </div>
            <p className="text-xs sm:text-sm text-blue-600">
              Boost service
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
          <span>Active</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
