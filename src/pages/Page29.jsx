import HeaderB from "../components/HeaderB";
import ServiceRequest from "../components/ServiceRequest24";
import ServiceRecipt from "../components/ServiceRecipt";


const Page29 = () => {
    return (     
           <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4"> 

            <HeaderB title="SERVICE DETAILS" />

            <ServiceRequest />          

            <ServiceRecipt />
        </div>
    );
};

export default Page29;
