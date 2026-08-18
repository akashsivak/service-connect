import SideMenu from "../components/SideMenu";
import ProfileBlock from "../components/ProfileBlock";
import ProfileEditForm from "../components/ProfileEditForm";
import TotalWorkStatus from "../components/TotalWorkStatus";

// Import icons (assuming lucide-react or similar)
import { Search, Bell, Settings, User } from "lucide-react";

const Page111 = () => {
  return (
    <div className="w-full min-h-screen flex bg-gray-100">

      {/* LEFT SIDEBAR */}
      <SideMenu />

      {/* RIGHT CONTENT */}
      <div className="flex-1 p-6 flex flex-col gap-4">

        {/* TOP BAR */}
        <div className="flex items-center gap-4">
          {/* SEARCH */}
          <div className="flex items-center bg-white rounded-full px-3 py-1.5 w-[250px] shadow-sm">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search here..."
              className="bg-transparent outline-none px-2 text-sm w-full"
            />
          </div>

          {/* NOTIFICATION */}
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-gray-100 cursor-pointer transition">
            <Bell className="w-4 h-4 text-gray-600" />
          </div>

          {/* SETTINGS */}
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-gray-100 cursor-pointer transition">
            <Settings className="w-4 h-4 text-gray-600" />
          </div>

          {/* PROFILE */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-[rgba(193,187,235,1)] flex items-center justify-center">
              <User className="w-4 h-4 text-[rgba(77,68,181,1)]" />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-[rgba(48,57,114,1)] m-0">Noble A.</p>
              <p className="text-gray-400 m-0 text-[10px]">Admin</p>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex gap-6 items-start">
          {/* 130 */}
          <ProfileBlock />

          {/* 131 */}
          <ProfileEditForm />

          {/* 132 */}
          <TotalWorkStatus />
        </div>
      </div>
    </div>
  );
};

export default Page111;
