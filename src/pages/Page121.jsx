import React from 'react'
import SideMenu from '../components/SideMenu'
import AdminMain from '../components/AdminMain'
import AdminMain1 from '../components/AdminMain1'
import QuickStatus1 from '../components/QuickStatus1'
import ItemCard from '../components/ItemCard'

const Page121 = () => {
  return (
    <>
    
    <div className='min-h-screen flex'>

      <SideMenu/>

      <div className='flex flex-col flex-1 p-3'>

<QuickStatus1 title="Sub-Categories"/>

      <ItemCard title="Cleaning" text="Cleaning"/>

      </div>

      
    </div>
    
    </>
  )
}

export default Page121