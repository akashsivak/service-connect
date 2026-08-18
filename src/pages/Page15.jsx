import React from "react";


import {BrowserRouter , Routes, Route, useNavigate } from "react-router-dom";
import Mheader from "../components/Mheader";
import Bookingdetails from "../components/Bookingdetail";



const Page15=()=>{
    const navigate = useNavigate();
    return(
        <div className=" w-full min-h-screen flex flex-col ">
            <Mheader onBackClick={()=>navigate("/Page12")} title="BOOKING DETAILS" />
            <Bookingdetails/>
      
        
    
        </div>
    )
}


export default Page15