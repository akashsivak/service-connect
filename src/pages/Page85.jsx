import React from "react";
import HeaderB from '../components/HeaderB'
import BottomNavBar from '../components/BottomNavBar'
import ActiveComplaint from "../components/ActiveComplaint";

const Page85 = () => {
  return (
    <div className="min-h-screen bg-gray-300 relative">
      
      {/* Header */}
      <HeaderB title="COMPLAINTS" showFilter = {true} showSearch = {true}/>

      {/* Centered Content */}
      <div className="absolute inset-0 flex justify-center pt-20 pb-24">
        <ActiveComplaint />
        
      </div>

      {/* Floating Toolbar */}
      <BottomNavBar />
    </div>
  );
};

export default Page85;
