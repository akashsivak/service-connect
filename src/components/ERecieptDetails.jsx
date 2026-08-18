import { Building2, CheckCircle, Copy } from "lucide-react";

export default function EReceiptDetails() {
  return (
    <div className="min-h-screen bg-white flex justify-center px-4 py-6">
      <div className="w-full max-w-md">

        {/* Top Illustration */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Building2 className="w-16 h-16 text-slate-400" />
            <CheckCircle className="w-6 h-6 text-emerald-500 absolute -right-2 -top-2 bg-white rounded-full" />
          </div>
        </div>

        {/* Barcode */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-full flex justify-between items-center border-y py-4">
            {Array.from({ length: 40 }).map((_, i) => (
              <span
                key={i}
                className={`h-${i % 3 === 0 ? "8" : "6"} w-0.5 bg-black`}
              />
            ))}
          </div>
          <div className="flex justify-between w-full text-xs text-slate-600 mt-2 px-2">
            <span>25234567</span>
            <span>28646345</span>
          </div>
        </div>

        {/* Receipt Details */}
        <div className="space-y-3 text-sm">
          <Detail label="Name" value="Scott R. Shoemake" />
          <Detail label="Email ID" value="shoemake.redial@gmail.com" />
          <Detail label="Course" value="3d Character Illustration Cre.." />
          <Detail label="Category" value="Web Development" />

          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-700">Transaction ID</span>
            <div className="flex items-center gap-2">
              <span className="text-slate-900">SK345680976</span>
              <Copy className="w-4 h-4 text-slate-500 cursor-pointer hover:text-slate-700" />
            </div>
          </div>

          <Detail label="Price" value="$55.00" />
          <Detail label="Date" value="Nov 20, 202X / 15:45" />

          {/* Status */}
          <div className="flex items-center justify-between pt-2">
            <span className="font-medium text-slate-700">Status</span>
            <span className="bg-emerald-500 text-white text-xs px-4 py-1 rounded">
              Paid
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable Row */
function Detail({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="font-medium text-slate-700">{label}</span>
      <span className="text-slate-900 text-right max-w-[60%] truncate">
        {value}
      </span>
    </div>
  );
}
