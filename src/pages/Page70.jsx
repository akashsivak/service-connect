import React from 'react'
import HeaderB from '../components/HeaderB'
import BottomNavBar from '../components/BottomNavBar'
import ServiceRequestList from '../components/ServiceRequestList'

function Pages70() {
  return (
    <>
      <HeaderB title='REQUESTS' showSearch={true} showFilter={true} />
      <ServiceRequestList />
      <BottomNavBar />
    </>
  )
}

export default Pages70
