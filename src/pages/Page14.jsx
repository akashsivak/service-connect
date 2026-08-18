import React from "react";


import {BrowserRouter , Routes, Route } from "react-router-dom";
import Mheader from "../components/Mheader";
import Serviceprofile from "../components/Serviceprofile";



const Page14=()=>{
    return(
        <div className=" w-full min-h-screen flex flex-col ">
            <Mheader title="PROFILE" />
            <Serviceprofile/>
      
        
    
        </div>
    )
}


export default Page14