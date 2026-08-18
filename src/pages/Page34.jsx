import AppHeader from '../components/AppHeader';

import ServiceItem from '../components/ServiceItem';
import ServiceList from '../components/ServicesList';
import  Toolbar from '../components/ToolBar' ;
const Page34 = () => {
    return (
         <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <AppHeader title='Services'/>
       
         < ServiceList />
       < Toolbar />
            
        </div>
    )
}

export default Page34