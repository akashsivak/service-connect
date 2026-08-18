import React from 'react'
import Header from '../components/AppHeader'
import UserProfile from '../components/UserProfile'
import BottomNavBar from '../components/BottomNavBar'
import { useNavigate } from 'react-router-dom'

const Page92 = () => {
  const navigate = useNavigate();
  return (
    <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>

      <Header title='PROFILE' onBackClick={()=>navigate("/Page10")} />
      <UserProfile/>
      <BottomNavBar/>
    </div>
  )
}

export default Page92
