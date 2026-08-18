import React, { useState } from "react";

const UserRequestsList = () => {
  const data = [
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" },
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" },
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" },
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" },
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" },
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" },
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" },
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" },
         { profile_pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBZa08soLdNnqwzni7bfVgNZYGz5-Oe25ZyA&s", name: "John Abraham", service: "Bulb change",place:"Challanam", time: "2 hours ago" }
       ];
     
       const VISIBLE_COUNT = 5;
       const [showAll, setShowAll] = useState(false);
     
       const visibleData = showAll ? data : data.slice(0, VISIBLE_COUNT);
     
       return (
           <div className="bg-white rounded-xl w-full">
             
             <div className="flex items-center justify-between px-4 py-3 ">
               <h3 className="font-semibold text-md">Requests</h3>
     
               {data.length > VISIBLE_COUNT && (
                 <button
                   onClick={() => setShowAll(!showAll)}
                   className="text-blue-800 text-sm font-semibold hover:underline"
                 >
                   {showAll ? "See less" : "See more"}
                 </button>
               )}
             </div>
     
             
             <div className="pb-4">
               {visibleData.map((item, index) => (
                 <div
                   key={index}
                   className="flex items-center justify-between p-4 bg-[#968163] rounded-xl gap-4 mb-3 text-white mx-2 shadow-lg"
                 >
                   <div className="flex items-center gap-3">
                     <img
                       src={item.profile_pic}
                       alt={item.name}
                       className="w-10 h-10 rounded-full"
                     />
                     <div>
                       <p className="text-sm font-semibold">{item.service}</p>
                       <p className="font-semibold">{item.name}</p>
                     </div>
                   </div>
                   <div className="flex flex-col items-end">
                   <span className="text-sm">{item.time}</span>
                   <p className="text-sm font-semibold">{item.place}</p>
                   </div>
                 </div>
               ))}
             </div>
     
           </div>
       );
}

export default UserRequestsList
