import AppHeader from '../components/AppHeader';

import UserProfile from '../components/UserProfile';
import ToolBar from '../components/ToolBar' ;

const Page35 = () => {
    return (
         <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <AppHeader title='PROFILE'/>
       < UserProfile />
       <ToolBar/>
            
        </div>
    )
}

export default Page35