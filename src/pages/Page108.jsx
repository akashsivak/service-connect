import SideMenu from "../components/SideMenu";
import AdminMain from "../components/AdminMain";
import StudentForm from "../components/StudentForm";

const Page108 = () => {
  return (
    <div className="min-h-screen flex bg-[#f4f6fb]">

      {/* Sidebar */}
      <SideMenu />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">

        {/* Centered container */}
        <div className="max-w-6xl mx-auto px-6 py-6 space-y-6">

          {/* Top header */}
          <AdminMain />

          {/* Form section */}
          <StudentForm />

        </div>
      </div>
    </div>
  );
};

export default Page108;
