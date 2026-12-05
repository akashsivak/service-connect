import { useLocation, useNavigate } from "react-router-dom";
import HeaderB from "../components/HeaderB"; 
import ReviewForm from "../components/ReviewForm33";    

const Page26 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const serviceId = location.state?.serviceId;

  console.log("Service id in page 26",serviceId);

  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">
        <HeaderB title="REVIEW"/>
        <ReviewForm serviceId={serviceId} />


    </div>
  );
}

export default Page26;