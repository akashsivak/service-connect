import React from 'react'
import { TrendingUp } from "lucide-react";
const payments = [
  { id: "#123456789", date: "2 March 2021, 13:45 PM", amount: "$ 50,036", status: "Complete" },
  { id: "#123456789", date: "2 March 2021, 13:45 PM", amount: "$ 50,036", status: "Pending" },
  { id: "#123456789", date: "2 March 2021, 13:45 PM", amount: "$ 50,036", status: "Canceled" },
  { id: "#123456789", date: "2 March 2021, 13:45 PM", amount: "$ 50,036", status: "Complete" },
];


const statusStyles={
  Complete:"text-green-500",
  Pending:"text-pruple-400",
  Canceled:"text-red-500"
}


const PaymentHistory = () => {
  return (
    <>
    
    <div className='bg-white w-full rounded-xl  max-w-5xl  p-6'>

        <h3 className='text-indigo-800 font-bold mb-6'>Payment History</h3>


      <div className='space-y-5'>

       {payments.map((payment,index)=>(
          <div 
          
          key={index}
          className='grid grid-cols-1 sm:grid-cols-4 items-center gap-5'    
          >
             
             <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-red-500 rounded-full text-white justify-center flex items-center gap-2 '>
                 <TrendingUp size={18} />
              </div>

              <span className='text-indigo-800 font-medium'>{payment.id}</span>
             </div>


             <span className='text-sm text-gray-400'>{payment.date}</span>



             <span className='font-medium text-indigo-800'>{payment.amount}</span>


             <span className={`font-medium ${statusStyles[payment.status]}`}>{payment.status}</span>
             </div>
       ))}
      </div>
    </div>



     {/* FOOTER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-8 text-sm text-gray-400">

        <span>Showing 1–5 from 100 data</span>

        {/* PAGINATION */}
        <div className="flex items-center gap-3 mt-4 sm:mt-0">
          <button className="text-gray-400">◀</button>
          <button className="w-8 h-8 rounded-full bg-indigo-600 text-white">1</button>
          <button className="w-8 h-8 rounded-full border">2</button>
          <button className="w-8 h-8 rounded-full border">3</button>
          <button className="text-gray-400">▶</button>
        </div>

      </div>
  
    
    
    </>
  )
}

export default PaymentHistory