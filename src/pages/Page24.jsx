
import { useParams,useLocation } from 'react-router-dom';
import EReceipt from '../components/EReceipt';
import HeaderDropdown from '../components/HeaderDropdown';

const Page24 = () => {
  const {id} = useParams();
  const location = useLocation();
  
  const paymentId = location.state?.paymentId;
  const orderId = location.state?.orderId;


  console.log("payment id in page24",paymentId);
  console.log("order id in page 24",orderId);

   console.log("BOOKING ID IN PAGE24:", id);
  return    (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">
      <HeaderDropdown />
      <EReceipt bookingId={id} paymentId={paymentId} orderId={orderId} />
    </div>
  );
}
export default Page24;

