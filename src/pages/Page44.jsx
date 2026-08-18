import React from 'react'
import Header4 from '../components/Header4'
import SecuritySettings111  from '../components/SecuritySettings111'
import { useNavigate } from 'react-router-dom'

function Page44() {
  const navigate = useNavigate();
  return (
    <div className='w-full bg-gray-200 min-h-screen flex flex-col'>
      <Header4 title='SECURITY'
      onBackClick={() =>navigate("/Page35")}
      />
      <div className="flex-1 flex flex-col">
        <SecuritySettings111/>
      </div>
    </div>
  )
}

export default Page44