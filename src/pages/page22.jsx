import HeaderB from "../components/HeaderB";
import CardPaymentForm from "../components/CardPaymentForm";

const Page22 = () => {
    return (
        <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">
            <HeaderB title=" NEW CARD" />
            
                <CardPaymentForm />
           </div>     
    );
};
export default Page22;