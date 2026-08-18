import React from 'react'
import Header from '../components/Header4'
import ChatPage from '../components/ChatPage67'

function Page46() {
  return (
    <div className='w-full bg-white h-screen flex flex-col overflow-hidden'>
      <Header title='Virginia M. Patterson' showPhone={true} theme='light' showSearch={true}/>
      <div className="flex-1 flex flex-col min-h-0">
        <ChatPage />
      </div>
    </div>
  )
}

export default Page46