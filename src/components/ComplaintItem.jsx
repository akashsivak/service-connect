import {
  Calendar,
  Clock,
  AlertOctagon,
  X,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ComplaintItem() {
  const navigate = useNavigate();
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-sm border border-gray-200 border-l-[10px] border-l-green-600 px-4 py-3 text-xs">

      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex gap-2">
          <span className="font-semibold text-gray-900">Tap Repair</span>
          <span className="text-gray-400 font-medium cursor-pointer">
            View
          </span>
        </div>
        <X className="w-3.5 h-3.5 text-gray-500 cursor-pointer" />
      </div>

      {/* User */}
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-full bg-gray-300" />
        <span className="font-medium text-gray-400">Keshavan</span>
      </div>

      {/* Status */}
      <div className="mb-2 text-gray-400 font-semibold">
        Pending
      </div>

      {/* Date & Time */}
      <div className="flex items-center gap-4 text-gray-400 mb-2">
        <div className="flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-orange-500" />
          <span>March 20, 2021</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-orange-300" />
          <span>09:00 - 10:00 AM</span>
        </div>
      </div>

      {/* Amount & Alert */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-gray-400">
          Amount: <span className="font-semibold">₹300/-</span>
        </span>
        <span className="flex items-center gap-1 text-red-600 font-medium">
          <AlertOctagon className="w-3.5 h-3.5" />
          Additional Requirements
        </span>
      </div>

      {/* Footer */}
      <div className="bg-green-700 px-3 py-1 grid grid-cols-3 items-center rounded-full">
        <div />
        <div onClick={()=>navigate("/Page32")} className="text-center text-white font-medium">
        Complete payment
        </div>
        <div className="flex justify-end">
          <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
            <ArrowRight className="w-3.5 h-3.5 text-green-700" />
          </div>
        </div>
      </div>

    </div>
  );
}
