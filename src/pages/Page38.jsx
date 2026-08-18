import AppHeader from "../components/AppHeader";
import About from "../components/About";

const Page38 = () => {
  return (
  <div className='w-full min-h-screen flex flex-col'>
      
      {/* Header */}
      <AppHeader title="ABOUT" />

      {/* Content */}
      <div className="flex-1">
        <About />
      </div>

    </div>
  );
};

export default Page38;
