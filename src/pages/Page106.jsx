import React from 'react'
import SideMenu from '../components/SideMenu'
import QuickStatus from '../components/QuickStatus'
import UserlistAdmin from '../components/UserlistAdmin'

const Page106 = () => {
  return (
   <> 
   <div className='min-h-screen flex '>
<SideMenu/>
   

   <div className='flex-1 flex flex-col p-6 gap-6 overflow-x-hidden'>
   <QuickStatus title="User Management"/> 

  <UserlistAdmin/>

    </div>
    </div>
   </>
  )
}

export default Page106