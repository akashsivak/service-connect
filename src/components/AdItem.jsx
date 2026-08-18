import { FiEdit } from "react-icons/fi";
import { BsCheckCircleFill } from "react-icons/bs";

const AdItem = ({ type }) => {
  return (
    <div className="
      relative
      bg-white rounded-xl shadow-md
      flex items-center justify-between
      border-l-[72px] md:border-l-[100px]
      border-gray-800
      overflow-visible
    ">
      
      {/* Left content */}
      <div className="flex items-center gap-3 md:gap-4">
        <div className="space-y-1 p-4 md:p-5">
          <div className="flex items-center gap-2">
            <p className="text-xs md:text-sm text-orange-500 font-semibold">
              {type}
            </p>
            <FiEdit className="text-gray-500 text-sm md:text-base" />
          </div>

          <p className="font-semibold text-sm md:text-base">Title</p>
          <p className="text-xs md:text-sm text-gray-500">Ad ID</p>

          <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600 mt-1">
            <span>420 Views</span>
            <span>|</span>
            <span>50 Hits</span>
          </div>
        </div>
      </div>

      {/* Status icon (half cut) */}
      <BsCheckCircleFill
        className="
          absolute
          top-4
          top-[-12%]
          right-[4%]
          text-green-500
          text-xl
          md:text-2xl
          bg-white
          rounded-full
        "
      />
    </div>
  );
};

export default AdItem;
