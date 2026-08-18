import React from 'react'
import AppHeader from '../components/AppHeader'
import ProfileForm from '../components/ProfileForm'
import { useNavigate } from 'react-router-dom'

const Page5 = () => {
  const navigate = useNavigate();
  return (
    <>

    <div className='min-h-screen flex flex-col items-center '>

    <AppHeader title="FILL YOUR PROFILE" 
    onBackClick={()=> navigate("/Page4")}
    />
    <ProfileForm/>
    </div>
    

    </>
  )
}

export default Page5