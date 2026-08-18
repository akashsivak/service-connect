import React from 'react'
import HeaderB from '../components/HeaderB'
import AdsList from '../components/AdsList'
import BottomNavBar from '../components/BottomNavBar'
const Page88 = () => {
  return (
    <div className='bg-gray-300 min-h-screen '>
      <HeaderB title="ADS MANAGEMENT" showFilter = {true} showSearch = {true}/>
      <AdsList />
      <BottomNavBar />
    </div>
  )
}

export default Page88
