import React from 'react';

import MHeader from '../components/Mheader';
import Toolbar from '../components/ToolBar';
import Cakecompo from '../components/Cakecompo';
const Page12 = () => {
    return (
        <div className=" w-full min-h-screen flex flex-col ">
            <MHeader showBack = "true" title="CAKE DELIVERY"showFilter = "true" showSearch = "false"/>
            <Cakecompo/>
            <Toolbar />
            
        </div>
    );
}

export default Page12