import React from 'react'
import Header4 from '../components/Header4'
import ChatList66 from '../components/ChatList66'
import FloatingToolbar21 from '../components/FloatingToolbar21'

function Page45() {
  return (
    <div className='w-full bg-gray-200 h-screen flex flex-col overflow-hidden'>
      <Header4 title='CHAT' showFilter={true} showSearch={true} />
      <ChatList66/>
      <FloatingToolbar21/>
    </div>
  )
}

export default Page45
