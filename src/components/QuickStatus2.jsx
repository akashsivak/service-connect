import React from 'react'

function QuickStatus2  ({stats})  {

   
    
  return (
    <>
     <div className="w-full px-6 py-4">
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">

     {stats.map((stat,index)=>
       <div key={index} className='bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm mx-auto'> 
        <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center text-white shrink-0`}>
          👤
        </div>

         <div>
            <p className='text-xs white text-gray-500 truncate min-w-0'>{stat.heading}</p>
          <p className="font-bold text-lg">{stat.value}</p>
          <p className="text-xs text-gray-500">{stat.label}</p>
          
        </div>
       
       </div>
    
    )}

    </div>
    </div>
  </>
  )
}

export default QuickStatus2