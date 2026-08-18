import React from 'react'
import SideMenu from '../components/SideMenu'
import QuickStatus1 from '../components/QuickStatus1'
import QuickStatus2 from '../components/QuickStatus2'
import AddCategoryForm from '../components/AddCategoryForm'
import AdCategory from '../components/AdCategory'
import AdsList from '../components/AdsList'
import Adlist1 from '../components/Adlist1'

const Page123 = () => {

     const stats =[

         { heading:"Categories", value: "932", label:"+10% than last month",  color: "bg-indigo-500" },
  { heading:"Sub categories", value: "754",label:"-0.5% than last month", color: "bg-orange-500" },
    { heading:"Sub categories", value: "754", label:"+10% than last month", color: "bg-indigo-500" },
      { heading:"Sub categories", value: "754", label:"-0.5%% than last month", color: "bg-orange-500" },

  
    ]
  return (
    <>
    
    <div className='min-h-screen flex'>


     <SideMenu/>

     <div className='flex flex-col flex-1 p-4 sm:p-6 overflow-hidden'>
       <QuickStatus1 title="Ads Management"/>
       <QuickStatus2 stats={stats}/>

      
         <div className='flex lg:flex-row md:flex-row sm: flex flex-col  justify-start p-4 max-w-xs gap-3'>
          <span className='text-xs font-semi-bold '>Franchise</span>
       <input type="text" placeholder='value' className='border-1 border-gray-600 bg-white outline-none text-nowrap ' />
        <span className='text-xs font-semi-bold '>Service Provider</span>
       <input type="text" placeholder='value' className='border-1 border-gray-600 bg-white outline-none  ' />
         
         
       
       </div>

       <div className='flex flex-col lg:flex-row gap-6'>
 <AdCategory/>
      
      <Adlist1/>

       </div>

      

     </div>

      
       

    </div>
    
    </>
  )
}

export default Page123