import { useParams } from "react-router-dom";
import HeaderB from "../components/HeaderB"
import PaymentSelection from "../components/PaymentSelection29";


const Page21 = () => {
 
  const {id} = useParams();


  console.log("Bookingid",id);

  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">
        <HeaderB title="PAYMENT METHODS"/>
        
        <PaymentSelection bookingId={id} />
    </div>
  );
}
export default Page21;