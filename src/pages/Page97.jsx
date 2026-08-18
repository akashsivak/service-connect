import React from 'react'
import Header from '../components/AppHeader'
import NotificationList from  '../components/NotificationList'

const Page97 = () => {
  return (
    <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <Header title='NOTIFICATION'/>
      <NotificationList/>
    </div>
  )
}

export default Page97
