import React from 'react'
import QuickStatus1 from '../components/QuickStatus1'
import SideMenu from '../components/SideMenu'
import AdCategory from '../components/AdCategory'

const Page124 = () => {
  return (
    <>
     
     <div className='min-h-screen flex'>
        
        <SideMenu/>
        
        <div className='flex flex-1 flex-col p-6'>
 <QuickStatus1 title="Ads Management"/>


         <div className='flex lg:flex-row md:flex-row sm: flex flex-col  justify-start p-4 max-w-xs gap-3'>
          <span className='text-xs font-semi-bold '>Franchise</span>
       <input type="text" placeholder='value' className='border-1 border-gray-600 bg-white outline-none text-nowrap ' />
        <span className='text-xs font-semi-bold '>Service Provider</span>
       <input type="text" placeholder='value' className='border-1 border-gray-600 bg-white outline-none  ' />
         
         
       
       </div>

       <AdCategory/>
        </div>
      
    
     </div>
    
    </>
  )
}

export default Page124