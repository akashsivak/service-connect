import HeaderB from "../components/HeaderB";
import ServiceRequestDetails from "../components/ServiceRquestDetails"; 
import ComplaintForm from "../components/ComplaintForm";

const Page30 = () => {
  return (     
    <div className="w-full min-h-screen flex flex-col bg-gray-200 ">  
      <HeaderB title="COMPLAINT FORM" />

      <ServiceRequestDetails />       
      <ComplaintForm />
    </div>
  );
};

export default Page30;
