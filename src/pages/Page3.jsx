import React from 'react'
import AppHeader from '../components/AppHeader'
import OtpVerify from '../components/OtpVerify'
import { useNavigate } from 'react-router-dom'

const Page3 = () => {
  const navigate = useNavigate();
  return (
    <>
    
    <div className='min-h-screen bg-gray-200 '>
     <AppHeader onBackClick={()=>navigate("/Page1")}  />
    <OtpVerify/>
    </div>
    
    
    </>
  )
}

export default Page3