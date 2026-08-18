import SideMenu from "../components/SideMenu";
import ProfileBlock from "../components/ProfileBlock";
import ProfileEditForm from "../components/ProfileEditForm";
import TotalWorkStatus from "../components/TotalWorkStatus";

const Page110 = () => {
  return (
    <div className="min-h-screen bg-[#f4f6fb] flex">

      {/* Sidebar */}
      <SideMenu />

      {/* Main content */}
      <div className="flex-1 px-4 py-6 md:px-6">

        {/* Responsive layout */}
        <div
          className="
            flex flex-col
            gap-6

            xl:grid xl:grid-cols-4 xl:gap-6
            items-start
          "
        >

          {/* Profile card */}
          <div className="w-full xl:col-span-1">
            <ProfileBlock />
          </div>

          {/* Edit profile form */}
          <div className="w-full xl:col-span-2">
            <ProfileEditForm />
          </div>

          {/* Work status */}
          <div className="w-full xl:col-span-1">
            <TotalWorkStatus />
          </div>

        </div>

      </div>
    </div>
  );
};

export default Page110;
