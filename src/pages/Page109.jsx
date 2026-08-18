import AdminMain1 from "../components/AdminMain1";
import SideMenu from "../components/SideMenu";
import BookingListAdmin from "../components/BookingListAdmin";
import BookingDetails from "../components/BookingDetails";

const Page109 = () => {
  return (
    <div className="min-h-screen flex bg-[#f4f6fb]">

      {/* LEFT: Sidebar */}
      <SideMenu />

      {/* RIGHT: Main content */}
      <div className="flex-1 flex flex-col">

        {/* Top header */}
        <AdminMain1 />

        {/* Page body */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <BookingListAdmin />
            <BookingDetails />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Page109;
