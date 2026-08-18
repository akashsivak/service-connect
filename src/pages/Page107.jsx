import SideMenu from "../components/SideMenu";
import QuickStatus1 from "../components/QuickStatus1";
import UserdetailsBanner from "../components/UserdetailsBanner";
import PaymentHistory from "../components/PaymentHistory";
import RecentActivityList from "../components/RecentActivityList";

const Page107 = () => {
  return (
    <div className="min-h-screen flex bg-[#f4f6fb]">
      {/* Sidebar */}
      <SideMenu />

      {/* Main content */}
      <div className="flex-1 p-6 space-y-6">
        {/* Top header */}
        <QuickStatus1 />

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* LEFT SIDE (2 columns) */}
          <div className="lg:col-span-2 space-y-6">
            <UserdetailsBanner />
            <PaymentHistory />
          </div>

          {/* RIGHT SIDE (1 column) */}
          <div className="space-y-6">
            <RecentActivityList />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Page107;
