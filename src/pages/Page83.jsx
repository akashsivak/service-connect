import React from 'react'
import AccountDetails from '../components/AccountDetails'
import TransactionList from '../components/TransactionList'
import Header from '../components/HeaderB'
import BottomNavBar from '../components/BottomNavBar'
const Page83 = () => {
  return (
    <div className='flex flex-col justify-center bg-gray-300 min-h-screen pb-10'>
      <Header title="FINANCIAL" showFilter = {true} showSearch = {true}/>
      <AccountDetails />
      <TransactionList />
      <BottomNavBar />
    </div>
  )
}

export default Page83
