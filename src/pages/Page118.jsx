import React from 'react'
import SideMenu from '../components/SideMenu'
import AdminMain from '../components/AdminMain'
import ServiceType from '../components/ServiceType'
import DailyWorkForm from '../components/DailyWorkForm'

function Page118  ()  {
  return (
    <>
     <div className='min-h-screen flex'>

     <SideMenu/>
     <div className='flex flex-1  flex-col  p-6 gap-6'>

        <AdminMain title="Service type"/>


       <div className='flex  flex-col lg:flex-row justify-between gap-8  '>

       
               <ServiceType/>
            
        
  
          
       
     
       <DailyWorkForm/>
       </div>

       
     </div>
     </div>
    </>
  )
}

export default Page118