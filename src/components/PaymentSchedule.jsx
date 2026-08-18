import { FiEdit, FiTrash2 } from "react-icons/fi";

const schedules = [
  {
    name: "All Dealers",
    sub: "Monthly",
    color: "bg-gray-300",
  },
  {
    name: "All Franchisee",
    sub: "Monthly",
    color: "bg-green-500",
  },
  {
    name: "All Service Providers",
    sub: "Weekly",
    color: "bg-green-500",
  },
  {
    name: "Thomas",
    sub: "Service Provider · Feb 24",
    color: "bg-green-500",
  },
  {
    name: "Banu - Service Provider",
    sub: "Service Provider · Feb 15",
    color: "bg-yellow-400",
  },
];

const PaymentSchedules = () => {
  return (
    <div className="p-6 bg-[#f5f6ff] min-h-screen">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-5xl">
        
        {/* Title */}
        <h2 className="text-orange-500 text-lg font-semibold mb-6">
          Payment Schedules
        </h2>

        {/* List */}
        <div className="space-y-5">
          {schedules.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between"
            >
              {/* Left section */}
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                  className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center`}
                >
                  <span className="text-white font-bold">◎</span>
                </div>

                {/* Text */}
                <div>
                  <p className="font-medium text-gray-800">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.sub}
                  </p>
                </div>
              </div>

              {/* Right actions */}
              <div className="flex items-center gap-4">
                {/* Status dot */}
                <span className="w-3 h-3 bg-orange-500 rounded-full"></span>

                {/* Icons */}
                <FiEdit className="cursor-pointer text-gray-700" />
                <FiTrash2 className="cursor-pointer text-gray-700" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default PaymentSchedules;
