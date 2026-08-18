import React from 'react'

import AppHeader1 from '../components/AppHeader1'
import Search from '../components/Search'
import Banner from '../components/Banner'
import ServicesCategory from '../components/ServicesCategory'
import PopularServicesFilter from '../components/PopularServicesFilter'
import ServiceCard from '../components/ServiceCard'
import TopServiceProviders from '../components/TopServiceProviders'
import BottomNavBar from '../components/BottomNavBar'
import { useNavigate } from 'react-router-dom'

const Page10 = () => {
 
  return (
    <>
    <div className='page'>
      <div className='page-container'>
   
   <AppHeader1/>
   <Search/>
   <Banner/>
    <ServicesCategory/>
    <PopularServicesFilter/>
    <div className='services-grid'>
      <ServiceCard/>
    <ServiceCard/>
    <ServiceCard/>
    <ServiceCard/>
    </div>
     <div className='providers-grid'>
          <TopServiceProviders/>
     </div>

    <BottomNavBar/>
    
    </div>
     </div>
    </>

  )
}

export default Page10