import React from 'react'
import HeaderB from '../components/HeaderB'
import CreateAdForm from '../components/CreateAdForm'
import BottomNavBar from '../components/BottomNavBar'
const Page89 = () => {
  return (
    <div className='bg-gray-300 min-h-screen '>
      <HeaderB title="CREATE ADS" showFilter = {true} showSearch = {true}/>
      <CreateAdForm />
      <BottomNavBar />
    </div>
  )
}

export default Page89
