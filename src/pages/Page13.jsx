import React from "react";


import {BrowserRouter , Routes, Route, useNavigate } from "react-router-dom";
import Mheader from "../components/Mheader";
import Form from "../components/Form";
import Requestservice from "../components/Requestservice";


const Page13=()=>{
    const navigate = useNavigate();
    return(
        <div className=" w-full min-h-screen flex flex-col ">
            <Mheader onBackClick={()=>navigate(-1)} title="SERVICE REQUEST" />
            <Requestservice/>
      
        
    
        </div>
    )
}


export default Page13