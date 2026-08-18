import HeaderDropdown from "../components/HeaderDropdown";
import EReceipt from "../components/EReceipt";
const Page25 = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">     
        <HeaderDropdown  title="E-RECEIPT" showBack={true} /> 
        <EReceipt />
    </div>
    );  
};
export default Page25;
