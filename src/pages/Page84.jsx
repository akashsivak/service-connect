import React from 'react'
import HeaderB from '../components/HeaderB'
import BottomNavBar from '../components/BottomNavBar'
import TransactionItem from '../components/TransactionItem'
const Page84 = () => {
  return (
    <div className='flex flex-col justify-center bg-gray-300 min-h-screen md:justify-start'>
      <HeaderB title="TRANSACTIONS" showFilter = {true} showSearch = {true}/>
      <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
      <TransactionItem />
      <TransactionItem />
      <TransactionItem />
      <TransactionItem />
      <TransactionItem />
      <TransactionItem />
      </div>
      <BottomNavBar />
    </div>
  )
}

export default Page84
