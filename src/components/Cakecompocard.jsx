import React from "react";
import { useNavigate } from "react-router-dom";

const Cakecompocard = ({ data }) => {
  const navigate = useNavigate();

  if (!data) return null;

  return (
    <div className="flex   bg-white rounded-xl shadow-sm border mt-2 lg:w-[90%]]">
<div onClick={()=>navigate("/Page13")}>
      <img
        src={data.image}
        alt={data.title}
        className="w-36 h-36 object-cover rounded-t-xl "
      />
</div>
      <div className="p-3">
        <p className="text-xs text-orange-500">
          {data.category}
        </p>

        <h3 className="text-sm font-semibold mt-1">
          {data.title}
        </h3>
        <div>
   <span className="font-semibold">{data.price}</span>
        </div>

       

        <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
          
   
          <span>{data.rating}</span>
          <span>|</span>
          <span>{data.reviews}</span>
        </div>
      </div>

    </div>
  );
};

export default Cakecompocard;

