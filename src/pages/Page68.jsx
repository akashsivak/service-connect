import React from 'react'
import HeaderB from '../components/HeaderB'
import DashboardPills from '../components/DashboardPills'
import RevenuePieChart from '../components/RevenuePieChart'
import ServiceReachGraph from '../components/ServiceReachGraph'
import RecentActivityList from '../components/RecentActivityList'
import ActiveServiceList from '../components/ActiveServiceList'
import BookingList from '../components/BookingList'
import UserRequestsList from '../components/UserRequestsList'

function Pages68() {
  return (
    <>
      <HeaderB title='SERVICE CONNECT' showMenu={true} />
      <DashboardPills />
      <RevenuePieChart />
      <ServiceReachGraph />
      <RecentActivityList />
      <ActiveServiceList />
      <BookingList />
      <UserRequestsList />
    </>
  )
}

export default Pages68
