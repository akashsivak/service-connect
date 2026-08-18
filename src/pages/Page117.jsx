import React from 'react'
import SideMenu from '../components/SideMenu'
import AdminMain from '../components/AdminMain'
import QuickStatus2 from '../components/QuickStatus2'
import ServicesHistory from '../components/ServicesHistory'

function Page117  ()  {
const stats = [
  { heading:"Total jobs", value: "932", label: "+10% than last month", color: "bg-indigo-500" },
  { heading:"Active jobs", value: "754", label: "-0.5% than last month", color: "bg-green-500" },
  { heading:"Completed jobs", value: "754", label: "-0.5% than last month", color: "bg-yellow-500" },
];

  return (
    <div className='min-h-screen flex'>
     <SideMenu/>
      <div className='flex-1 flex flex-col p-6 gap-6 overflow-hidden'>
          
        <AdminMain title="Transaction History"/>
        <QuickStatus2 stats={stats}/>
        <ServicesHistory/>
      </div>

    </div>
  )
}

export default Page117