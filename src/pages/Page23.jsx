import HeaderB from "../components/HeaderB";  
import AlertModal from "../components/AlertModalB";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";


const Page23 = () => {
  const {id} = useParams();
  const location = useLocation();



  const paymentId = location.state?.paymentId;
  const orderId = location.state.orderId;

  console.log("🔥 PAGE23 STATE:", location.state);
console.log("🔥 PAYMENT ID TYPE:", typeof paymentId);


  console.log("Payment id in page23",paymentId);
  console.log("order in page 23",orderId);
  console.log("Booking id",id)
  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">     
        <HeaderB title="ALERT MODAL" showBack={true} />
        <AlertModal bookingId={id} paymentId={paymentId} orderId={orderId} />
    </div>
  );
}   

export default Page23;