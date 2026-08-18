import { ShieldCheck, ArrowRight, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 sm:px-6">
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md bg-slate-50 rounded-3xl shadow-2xl px-6 sm:px-8 py-10 text-center relative">

        {/* Decorative dots */}
        <span className="absolute top-8 left-6 w-2 h-2 bg-orange-500 rounded-full" />
        <span className="absolute top-10 right-8 w-2 h-2 bg-yellow-400 rounded-full" />
        <span className="absolute bottom-32 left-6 w-2 h-2 bg-red-500 rounded-full" />
        <span className="absolute bottom-36 right-8 w-2 h-2 bg-emerald-500 rounded-full" />

        {/* Lines */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-2">
          <span className="w-5 sm:w-6 h-0.5 bg-slate-900 rotate-[-25deg]" />
          <span className="w-5 sm:w-6 h-0.5 bg-teal-500 rotate-[-25deg]" />
        </div>

        {/* Stars */}
        <div className="flex justify-center gap-2 mt-6 sm:mt-8">
          <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-yellow-400" />
          <Star className="w-6 h-6 sm:w-7 sm:h-7 text-yellow-400 fill-yellow-400" />
          <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-yellow-400" />
        </div>

        {/* Shield */}
        <div className="mt-4 flex justify-center">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 flex items-center justify-center">
            <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-emerald-600" />
          </div>
        </div>

        {/* Title */}
        <h2 className="mt-6 text-lg sm:text-xl font-bold text-slate-700">
          Congratulations
        </h2>

        {/* Description */}
        <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed px-2 sm:px-6">
          Your Payment is Successful. Purchase a New Course.
        </p>

        {/* Link */}
        <button className="mt-4 text-emerald-600 text-sm font-medium hover:underline">
          Watch the Course
        </button>

        {/* Button */}
        <button onClick={() => navigate('/pages64')} className="mt-6 w-full bg-slate-900 text-white py-3 px-4 rounded-full flex items-center justify-between shadow-lg hover:bg-slate-800 transition">
          <span className="ml-2 text-sm sm:text-base">E - Receipt</span>
          <span className="bg-white text-slate-900 rounded-full p-2">
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>
    </div>
  );
}
