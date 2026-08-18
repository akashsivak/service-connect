import React from 'react'
import HeaderB from '../components/HeaderB'
import BottomNavBar from '../components/BottomNavBar'
import RegisteredServiceList from '../components/RegisteredServiceList'

function Pages69() {
  return (
    <>
      <HeaderB title='REGISTERED SERVICES' showFilter={true} showSearch={true} />
      <RegisteredServiceList />
      <BottomNavBar />
    </>
  )
}

export default Pages69
