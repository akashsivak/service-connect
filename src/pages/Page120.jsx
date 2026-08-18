import React from 'react'
import SideMenu from '../components/SideMenu'
import QuickStatus1 from '../components/QuickStatus1'
import AddCategoryForm from '../components/AddCategoryForm'

const Page120 = () => {
  return (
    <>
    
    <div className='min-h-screen flex'>

        <SideMenu/> 

        <div className='flex flex-col flex-1 p-6'>

<QuickStatus1 title="Category"/>

<AddCategoryForm/>

        </div>

        
    </div>
    
    </>
  )
}

export default Page120