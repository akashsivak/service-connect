import React from 'react'
import { FaMagnifyingGlass, FaChevronDown, FaPlus } from 'react-icons/fa6'

function ServicesHistory() {
  const users = [
    {
      id: 1,
      name: "Samanta William",
      jobId: "FRDLSE1201",
      date: "March 25, 2021",
      franchise: "Recto C",
      agent: "Rahul",
      serviceproviderid:"R012344575",
      customerid: "R012344575",
      customertype:"Service Provider",
      jobtype:"One time lead",
      status:"Active"
    },
    {
     
     id: 1,
      name: "Samanta William",
      jobId: "FRDLSE1201",
      date: "March 25, 2021",
      franchise: "Recto C",
      agent: "Rahul",
      serviceproviderid:"R012344575",
      customerid: "R012344575",
      customertype:"Service Provider",
      jobtype:"One time lead",
      status:"Active"
    },
    {
     id: 1,
      name: "Samanta William",
      jobId: "FRDLSE1201",
      date: "March 25, 2021",
      franchise: "Recto C",
      agent: "Rahul",
      serviceproviderid:"R012344575",
      customerid: "R012344575",
      customertype:"Service Provider",
      jobtype:"One time lead",
      status:"Active"
    },
    {
      id: 1,
      name: "Samanta William",
      jobId: "FRDLSE1201",
      date: "March 25, 2021",
      franchise: "Recto C",
      agent: "Rahul",
      serviceproviderid:"R012344575",
      customerid: "R012344575",
      customertype:"Service Provider",
      jobtype:"One time lead",
      status:"Active"
    },
    {
        
     id: 1,
      name: "Samanta William",
      jobId: "FRDLSE1201",
      date: "March 25, 2021",
      franchise: "Recto C",
      agent: "Rahul",
      serviceproviderid:"R012344575",
      customerid: "R012344575",
      customertype:"Service Provider",
      jobtype:"One time lead",
      status:"Active"
    },{
        
     id: 1,
      name: "Samanta William",
      jobId: "FRDLSE1201",
      date: "March 25, 2021",
      franchise: "Recto C",
      agent: "Rahul",
      serviceproviderid:"R012344575",
      customerid: "R012344575",
      customertype:"Service Provider",
      jobtype:"One time lead",
      status:"Active"
    },{
        
     id: 1,
      name: "Samanta William",
      jobId: "FRDLSE1201",
      date: "March 25, 2021",
      franchise: "Recto C",
      agent: "Rahul",
      serviceproviderid:"R012344575",
      customerid: "R012344575",
      customertype:"Service Provider",
      jobtype:"One time lead",
      status:"Active"
    }
  ];

  return (
       <div className="w-full max-w-300 mx-auto p-6">
   
         {/* ===== TOP BAR ===== */}
         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
   
           {/* SEARCH */}
           <div className="relative w-full md:max-w-sm">
             <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-700" />
             <input
               type="text"
               placeholder="Search here..."
               className="w-full pl-11 pr-4 py-3 rounded-full bg-white shadow-sm outline-none text-sm"
             />
           </div>
   
           {/* ACTION BUTTONS */}
           <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 px-5 py-2 border border-indigo-600 rounded-full text-indigo-600 text-sm font-medium">
               Newest <FaChevronDown />
             </button>
   
             <button className="flex items-center gap-2 px-5 py-2 bg-indigo-600 rounded-full text-white text-sm font-medium">
               <FaPlus /> New User
             </button>
           </div>
         </div>
   
         {/* ===== TABLE WRAPPER ===== */}
         <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
   
           {/* TABLE HEADER */}
           <div className="
             grid grid-cols-11  md:grid-cols-6 lg:grid-cols-11
             gap-4 px-8 py-4 text-sm font-semibold text-indigo-700 
            min-w-[900px]">
             <input type="checkbox" />
             <span>JOB_ID</span>
             <span className=" md:block">Date</span>
             <span className=" md:block">Franchise</span>
             <span className=" lg:block">Agent</span>
             <span className=" lg:block">Service providerid</span>
             <span className=" lg:block">Customer ID</span>
             <span className=' lg:block'>Customer type</span>
              <span className=' lg:block'>Job type</span>
             <span>Status</span>
             <span className=" lg:block">Action</span>
           </div>
   
           {/* TABLE ROWS */}
           {users.map((user) => (
             <div
               key={user.id}
               className="
                 grid grid-cols-11 md:grid-cols-6 lg:grid-cols-11
                 gap-6 px-6 py-4 text-xs items-center 
                 hover:bg-gray-50 transition min-w-[900px] 
               "
             >
               <input type="checkbox" />
   
               <span className="font-bold whitespace-nowrap">{user.jobId}</span>
   
               <span className=" md:block text-indigo-600 whitespace-nowrap">
                 {user.date}
               </span>
   
               <span className=" md:block text-gray-500 whitespace-nowrap">
                 {user.franchise}
               </span>
   
               <span className=" lg:block">
                 {user.agent}
               </span>
   
               <span className=" lg:block">
                 {user.serviceproviderid}
               </span>
                <span className=" lg:block">
                 {user.customerid}
               </span>
               
                <span className=" lg:block">
                 {user.customertype}
               </span>
             <span className=" lg:block">
                 {user.jobtype}
               </span>
   
               <span
                 className={`px-3 py-1 rounded-full text-xs w-fit
                   ${
                     user.status === "Active"
                       ? "bg-green-100 text-green-600"
                       : "bg-red-100 text-red-500"
                   }
                 `}
               >
                 {user.status}
               </span>
   
               <span className=" lg:block cursor-pointer">⋮</span>
             </div>
           ))}
         </div>
   
         {/* FOOTER */}
         <div className="flex justify-between items-center text-xs text-gray-500 mt-4">
           <span>Showing 1–5 from 100 data</span>
           <div className="flex items-center gap-2">
             <button className="px-3 py-1 rounded-full bg-indigo-600 text-white">1</button>
             <button className="px-3 py-1 rounded-full border">2</button>
             <button className="px-3 py-1 rounded-full border">3</button>
           </div>
         </div>
       </div>
     );
}

export default ServicesHistory