import React from 'react'
import Header from '../components/AppHeader'
import About from '../components/About'

const Page95 = () => {
  return (
    <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <Header title='ABOUT'/>
      <About/>
    </div>
  )
}

export default Page95
