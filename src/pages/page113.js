import SideMenu from "../components/SideMenu";
import FranchiseDetails from "../components/FranchiseDetails";
import { Search, Bell, Settings, User } from "lucide-react";

const Page113 = () => {
  return (
    <div className="w-full min-h-screen flex bg-[rgba(245,243,255,1)]">

      {/* LEFT SIDEBAR */}
      <SideMenu />

      {/* RIGHT CONTENT */}
      <div className="flex-1 flex flex-col">

        {/* TOP HEADER */}
        <div className="w-full h-[70px] flex items-center justify-between px-8">

          {/* TITLE */}
          <h1 className="text-xl font-bold text-[rgba(48,57,114,1)]">
            Franchisee Details
          </h1>

          {/* RIGHT CONTROLS */}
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
                <p className="font-semibold text-[rgba(48,57,114,1)] m-0">
                  Noble A.
                </p>
                <p className="text-gray-400 m-0 text-[10px]">Admin</p>
              </div>
            </div>

          </div>
        </div>

        {/* PAGE BODY */}
        <div className="flex flex-1 items-start mt-2">

          {/* WHITE CARD */}
          <div className="bg-white rounded-[20px] shadow-lg p-4 w-full max-w-[900px] ml-6">
            <FranchiseDetails />
          </div>

        </div>

      </div>
    </div>
  );
};

export default Page113;
