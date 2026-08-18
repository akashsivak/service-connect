import React from 'react'
import SideMenu from '../components/SideMenu'
import AdminMain from '../components/AdminMain'
import ServiceType from '../components/ServiceType'
import DailyWorkForm from '../components/DailyWorkForm'

const Page118 = () => {
  return (
    <div className='w-full min-h-screen flex bg-gray-100'>

      {/* Sidebar */}
      <SideMenu />

      {/* Main Content */}
      <div className='flex-1 flex flex-col p-6 gap-6 overflow-x-hidden'>

        <AdminMain title="Service Type" />

        {/* Content Section */}
        <div className='flex flex-col lg:flex-row gap-6'>

          {/* Left Card */}
          <div className='w-full lg:w-[28%]'>
            <ServiceType />
          </div>

          {/* Right Card */}
          <div className='w-full lg:w-[72%]'>
            <DailyWorkForm />
          </div>

        </div>

      </div>
    </div>
  )
}

export default Page118
