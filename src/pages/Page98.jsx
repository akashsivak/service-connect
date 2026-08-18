import React from 'react'
import Header from '../components/AppHeader'
import FAQ from '../components/FAQ'
import HelpCenter from '../components/HelpCenter'
import { useNavigate } from 'react-router-dom'
const Page98 = () => {
  const navigate = useNavigate();
  return (
    <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <Header title='HELP CENTER'
      onBackClick={()=>navigate("/Page35")}
      />
       <HelpCenter />
      <FAQ />
     
    </div>
  )
}

export default Page98
