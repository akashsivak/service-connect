import AppHeader from '../components/AppHeader';

import UserProfileEditForm from '../components/UserProfileEditForm';
import ToolBar from '../components/ToolBar' ;
import { useNavigate } from 'react-router-dom';

const Page36 = () => {
    const navigate = useNavigate();
    return (
         <div className='w-full min-h-screen flex flex-col bg-gray-200 space-y-6'>
      <AppHeader title='EDIT PROFILE'
      onBackClick={()=>navigate(-1)}
      />
       < UserProfileEditForm />
       <ToolBar/>
            
        </div>
    )
}

export default Page36