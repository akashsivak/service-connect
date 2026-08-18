import HeaderB from "../components/HeaderB";
import BottomNavBar from "../components/BottomNavBar";
import JobList from "../components/JobList";


const Page28 = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">     

        <HeaderB title="Jobs"/>
        <JobList />
      
        <BottomNavBar />        
    </div>
    );          
}
export default Page28;  
