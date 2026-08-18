import AppHeader from "../components/AppHeader";
import ComplaintItem from "../components/ComplaintItem";
import ToolBar from "../components/ToolBar";

const Page31 = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-200">
      
      <AppHeader title="COMPLAINT" />

      {/* Content */}
      <div className="flex-1 px-4 py-4">
        <div className="grid grid-cols-1 gap-4 max-w-5xl mx-auto lg:grid-cols-2">
          
          <ComplaintItem />
          <ComplaintItem />
          

        </div>
      </div>

      <ToolBar />
    </div>
  );
};

export default Page31;
