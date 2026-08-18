import React from 'react'
import Header4 from '../components/Header4'
import HelpCenter49 from '../components/HelpCenter49'
function Page41() {
  return (
    <div className='w-full bg-gray-200 min-h-screen flex flex-col space-y-6'>
      <Header4 title='HELP CENTER' showFilter={true} showSearch={true} />
      <HelpCenter49/>
    </div>
  )
}

export default Page41