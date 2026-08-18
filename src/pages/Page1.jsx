import React from 'react'
import Header from '../components/Header'
import Authform from '../components/Authform'
import FooterAuth from '../components/FooterAuth'

const Page1 = () => {
  return (
    <>
    <div className=' min-h-screen flex flex-col items-center'>
    <Header/>
    <Authform/>
    <FooterAuth/>
    </div>
    
    
    </>
  )
}

export default Page1