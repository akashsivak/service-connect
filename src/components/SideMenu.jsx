import React, { useState } from 'react'
import { CiHome } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { MdCleaningServices } from "react-icons/md";
import { BsSuitcaseLgFill } from "react-icons/bs";
import { GiReceiveMoney } from "react-icons/gi";
import { FaCoins } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { IoChatbox } from "react-icons/io5";
import { IoSettingsSharp } from "react-icons/io5";
import { RiSuitcase3Fill } from "react-icons/ri";
import { RiAdvertisementFill } from "react-icons/ri";
import { IoIosNotifications } from "react-icons/io";
import { SpaceIcon } from 'lucide-react';
const SideMenu = () => {

    const [isOpen ,setIsOpen] = useState(false);

    const menuItems = [
    { icon: CiHome, label: "Dashboard" },
    { icon: CiUser, label: "Users" },
    { icon: MdCleaningServices, label: "Service Providers" },
    { icon: BsSuitcaseLgFill, label: "Franchise" },
    { icon: GiReceiveMoney, label: "Finance" },
    { icon: FaCoins, label: "Accounts" },
    { icon: CgProfile, label: "Profile" },
    { icon: IoChatbox, label: "Chat" },
    { icon: IoSettingsSharp, label: "Settings" },
    { icon: RiSuitcase3Fill, label: "Service Management" },
    { icon: RiAdvertisementFill, label: "Ads Management" },
    { icon: IoIosNotifications, label: "Notifications" },
  ];
 return  (

    <>
     
     {/*  Harmburger   */}


     <div className=''>

        <button className='md:hidden p-3 text-white bg-[#4d44b5]' onClick={()=>
            setIsOpen(true)}
            >
               ☰
            </button>    
             
             {/* Sidebar  */}
            <div
            className={`fixed top-0 left-0 z-50 h-full w-64 
                overflow-y-auto
            bg-[#4d44b5] transform transition-transform duration-300
            ${isOpen ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0 md:static
            `
        
        
        }
            
            
            >


                <button className='md:hidden lg:hidden text-white text-xl p-3' onClick={()=> setIsOpen(false)}>
               X

                </button>



                 <div className='min-h-screen bg-[#4D44B5]'>
           
        <ul className='flex flex-col gap-7 p-5 '>
            <img src="/logo1.png" alt="" className='h-13 w-25' />
 {menuItems.map((item,index)=>{
    const Icon = item.icon;
      return(
         <li      
         key={index}
         className="flex item-center gap-3 text-white cursor-pointer "
         >
           <Icon className="text-xl"/>
             <span>{item.label} </span>
         
         
         </li>
    
      );
 })}
       
        </ul>

        <div className='flex flex-col items-start gap-3 p-5'>
<span className='text-white text-sm'>Service connect</span>

       <span className='text-white text-xs'>Lets grow together</span>
        </div>

        
      
     </div>


            </div>
  
     

    
     </div>
    
   </> 
)
}

export default SideMenu