import React from 'react'
import Header from '../components/AppHeader'
import WorkList from '../components/WorkList'
import FloatingToolbar from '../components/FloatingToolbar '

const Page93 = () => {
  return (
    <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <Header title='WORKS'/>
      <WorkList/>
       
       <FloatingToolbar/>
    </div>
  )
}

export default Page93
