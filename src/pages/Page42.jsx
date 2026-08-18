import React from 'react'
import Header4 from '../components/Header4'
import HelpCenter49 from '../components/HelpCenter49'

function Page42() {
  return (
    <div className='w-full bg-gray-200 min-h-screen flex flex-col'>
      <Header4 title='HELP CENTER' showFilter={true} showSearch={true} />
      <HelpCenter49 defaultTab="CONTACT US" />
    </div>
  )
}

export default Page42