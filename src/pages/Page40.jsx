import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';

import NotificationList from '../components/NotificationList';

const Page40 = () => {
    const navigate = useNavigate();
    return (
          <div className='w-full min-h-screen flex flex-col'>
      <AppHeader title='NOTIFICATIONS'onBackClick={()=>navigate("/Page35")} />
       <div className="flex-1">
       < NotificationList />
            </div>
        </div>
    )
}

export default Page40