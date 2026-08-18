import HeaderB from "../components/HeaderB"
import PaymentSelection from "../components/PaymentSelection29";


const Page21 = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">
        <HeaderB title="PAYMENT METHODS"/>
        
        <PaymentSelection />
    </div>
  );
}
export default Page21;