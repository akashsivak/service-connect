import React from 'react'
import Header4 from '../components/Header4.jsx'
import InvitationItem57 from '../components/InvitationItem57.jsx'
import InvitationList68 from '../components/InvitationList68.jsx'
import { useNavigate } from 'react-router-dom'

function Page48() {
  const navigate = useNavigate();
  return (
    <div className='w-full bg-[#DEDCDC] min-h-screen flex flex-col pb-20'>
      <Header4 title='INVITE FRIEND' showFilter={true} showSearch={true}
      onBackClick={()=>navigate("/Page35")}
      />
      <InvitationItem57/>
      <InvitationList68/>
    </div>
  )
}

export default Page48