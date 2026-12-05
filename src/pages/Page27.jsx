import HeaderB from "../components/HeaderB";  
import ReviewList from "../components/ReviewList";
import { useLocation, useParams } from "react-router-dom";




const Page27 = () => {

  const {serviceId} = useParams();

console.log("Service id in page 27",serviceId);
  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">
        <HeaderB title="Reviews"/>
        <ReviewList  serviceId={serviceId}  />

        
        
    </div>
  );
}
export default Page27;