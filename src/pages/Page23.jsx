import HeaderB from "../components/HeaderB";  
import AlertModal from "../components/AlertModalB";


const Page23 = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">     
        <HeaderB title="ALERT MODAL" showBack={true} />
        <AlertModal />
    </div>
  );
}   

export default Page23;