import { useNavigate } from 'react-router-dom';
import AppHeader from '../components/AppHeader';

import TermsAndConditions from '../components/TermsAndConditions';

const Page39 = () => {
    const navigate = useNavigate();
    return (
         <div className='w-full min-h-screen flex flex-col'>
      <AppHeader title='TERMS AND CONDITIONS'
      onBackClick={()=>navigate("/Page35")}
      />
       <div className="flex-1">
       < TermsAndConditions />
        </div>    
        </div>
    )
}

export default Page39