import React from "react";


import {BrowserRouter , Routes, Route, useNavigate } from "react-router-dom";
import Mheader from "../components/Mheader";
import Toolbar from "../components/ToolBar";
import Bookeditem from "../components/Bookeditem";




const Page16=()=>{
    const navigate = useNavigate();
    return(
        <div className=" w-full min-h-screen flex flex-col ">
            <Mheader onBackClick={()=>navigate("/Page13")} title="BOOKINGS" />
            <Bookeditem/>
            <Toolbar/>
      
        
    
        </div>
    )
}


export default Page16