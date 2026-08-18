import { X, CalendarDays, Clock } from "lucide-react";

export default function ServiceRequestItem() {
  return (
    <div className="w-full bg-neutral-100 py-6 px-4 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md flex overflow-hidden">

        {/* Left Accent */}
        <div className="w-2 bg-blue-900" />

        {/* Content */}
        <div className="flex-1 p-4 sm:p-5">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                Tap Repair
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Rose
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">
                Today, 09:30 AM
              </span>
              <button>
                <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
              </button>
            </div>
          </div>

          {/* Status */}
          <p className="mt-2 text-xs sm:text-sm text-orange-500 font-medium">
            Pending
          </p>

          {/* Schedule */}
          <div className="mt-3 space-y-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <CalendarDays className="w-4 h-4 text-orange-500" />
              <span>March 20, 2021</span>
              <Clock className="w-4 h-4 text-orange-500 ml-3" />
              <span>09.00 – 10.00 AM</span>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <CalendarDays className="w-4 h-4 text-orange-500" />
              <span>March 21, 2021</span>
              <Clock className="w-4 h-4 text-orange-500 ml-3" />
              <span>09.00 – 10.00 AM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
