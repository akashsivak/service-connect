import React from "react";


import {BrowserRouter , Routes, Route } from "react-router-dom";
import Header from "../components/Header";
import Formcardcomponent2 from "../components/Formcardcomponent2";

import Sociallogincomponent from "../components/Sociallogincomponent";
const Pagef=()=>{
    return(
        <div className="w-full min-h-screen flex flex-col bg-gray-200">
            <Header/>
            <Formcardcomponent2/>
            <Sociallogincomponent/>
    
        </div>
    )
}


export default Pagef