import React from 'react'
import Header from '../components/AppHeader'
import BoostServiceForm from '../components/BoostServiceForm'

const Page91 = () => {
  return (
    <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <Header title='BOOST SERVICE'/>
       <BoostServiceForm/>
    </div>
  )
}

export default Page91
