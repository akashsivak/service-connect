import React from 'react'

const PaymentForm = () => {
  return (
    <>
    
    <div className='bg-white rounded-2xl shadow-lg p-6 max-w-2xl mx-auto'>

     <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>

          <div className='space-y-4'>
             
             <div>
                <label className='text-sm font-medium'>User Type</label>
                <select className='w-full h-10 mt-2 rounded px-4 text-sm border border-gray-500 '>
                    <option>User Name/ID/Group/Location</option>
                </select>
             </div>

              <div>
                <label className='text-sm font-medium'>User Name/ID</label>
                <select className='w-full h-10 mt-2 rounded px-4 text-sm border border-gray-500 '>
                    <option>User Name/ID/Group/Location</option>
                </select>
             </div>

             <div className='flex items-center gap-2'>

                <input type="checkbox" />

                <span className='text-sm'>Auto payout Schedule</span>
                
             </div>
                
                <select className='w-full h-10 mt-2 rounded px-4 text-sm border border-gray-500 '>
                    <option>User Name/ID/Group/Location</option>
                </select>

             <input type="checkbox" />

                <span className='text-sm p-2'>Manual payout Schedule</span>

                <div className='flex items-center gap-3 mt-3' >
                   <span className='bg-gray-400 rounded text-blue-600 p-2'>Jun10,2024</span>
                <span className='bg-gray-400 rounded text-blue-600 p-2'>9:41AM</span>
                 </div>
                   <span className='text-sm p-2'>   Payment method</span>
                 

                 <select className='w-full h-10 mt-2 rounded px-3 text-sm border border-gray-500 '>
                    <option>Value</option>
                </select>

                <span className='text-sm p-2'>   Account holder name</span>
                 

                 <select className='w-full h-10 mt-2 rounded px-3 text-sm border border-gray-500 '>
                    <option>Value</option>
                </select>

                <span className='text-sm p-2'>  Bank branch</span>
                 

                 <select className='w-full h-10 mt-2 rounded px-3 text-sm border border-gray-500 '>
                    <option>Value</option>
                </select>
          </div>

            <div>
             <div className='bg-linear-to-r from-gray-600 to-gray-500 rounded-xl shadow-1xl p-6 text-white'>
               
             <p className='text-sm'>Lasso Kayne</p>
             <p className='text-xs opacity-80 mt-5'>4551 5667 8886 7775</p>

             <div className='mt-4 flex justify-between'>

                <p className='text-sm'>Account Balance</p>
                <p className='text-2xl '>$121,000</p>
             </div>
                                           
            </div>

            <div className='flex items-center gap-2 mt-5'>

                <input type="checkbox" />

                <span className='text-sm'>Auto payment</span>
                
             </div>

             <select className='w-full h-10 mt-2 rounded px-2 text-sm border border-gray-500 outline-none '>
                    <option className=''>Percentage</option>
                </select>

                 <div className='flex items-center gap-2 mt-5'>

                <input type="checkbox" />

                <span className='text-sm'>Manual payment</span>
                
             </div>

            <input type="text"
            placeholder='amount'
            className='px-2 rounded w-full h-10 mt-2 text-sm bg-white text-black' />
            
             <div className='flex items-center gap-2 mt-5'>
              <span className='text-sm'>Bank name</span>
             </div>
             <input type="text"
              placeholder='Value' 
              className='rounded p-2 mt-1'/>
              <div className='flex items-center gap-2 mt-5'>
              <span className='text-sm'>Bank name</span>
             </div>
             <input type="text"
              placeholder='Value' 
              className='rounded p-2 mt-1'/>
              <div className='flex items-center gap-2 mt-5'>
              <span className='text-sm'>Bank name</span>
             </div>
             <input type="text"
              placeholder='Value' 
              className='rounded p-2 mt-1'/>
     </div>
     </div>




      <div className="flex justify-center gap-6 mt-10">
        <button className="px-8 h-12 rounded-full border">
          Status
        </button>
        <button className="px-10 h-12 rounded-full bg-orange-500 text-white">
          Delete
        </button>
        <button className="px-10 h-12 rounded-full bg-indigo-600 text-white">
          Save
        </button>
      </div>
    </div>

    
     
    </>
  )
}

export default PaymentForm