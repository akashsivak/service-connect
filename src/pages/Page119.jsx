import React from 'react'
import SideMenu from '../components/SideMenu'
import AdminMain from '../components/AdminMain'
import AdminMain1 from '../components/AdminMain1'
import QuickStatus from '../components/QuickStatus'
import QuickStatus1 from '../components/QuickStatus1'
import QuickStatus2 from '../components/QuickStatus2'
import ItemCard from '../components/ItemCard'
 
const Page119 = ({text}) => {
 

    const stats =[

         { heading:"Categories", value: "932",  color: "bg-indigo-500" },
  { heading:"Sub categories", value: "754", color: "bg-green-500" },
  
    ]

  return (
  <>
     
  <div className='min-h-screen flex'>

    <SideMenu/>

    <div className='flex flex-col flex-1 p-4 sm:p-6 gap-6 overflow-x-hidden'>
     <QuickStatus1 title="Categories"/>
     <QuickStatus2 stats={stats}/>
     
   <ItemCard title="Categories" text="Main"/>

    </div>
   
  </div>
  
  
  </>
  )
}

export default Page119