import AppHeader from '../components/AppHeader';
import TransactionList from '../components/TransactionList' ;
import TransactionItem from '../components/TransactionItem';

import  Toolbar from '../components/ToolBar' ;
const Page33 = () => {
    return (
         <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <AppHeader title='Transaction'/>
      < TransactionList />
    < Toolbar />
            
        </div>
    )
}

export default Page33