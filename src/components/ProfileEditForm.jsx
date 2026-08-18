import React from "react";

const ProfileEditForm = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 w-full">
      <h2 className="text-lg font-semibold mb-6">Edit Profile</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className="input" placeholder="First Name" />
        <input className="input" placeholder="Last Name" />

        <input className="input" placeholder="Email" />
        <div className="flex gap-2">
          <select className="input w-24">
            <option>+91</option>
          </select>
          <input className="input flex-1" placeholder="Phone Number" />
        </div>

        <input className="input" placeholder="Change Password" />
        <select className="input">
          <option>Nationality</option>
          <option>India</option>
        </select>

        <select className="input md:col-span-2">
          <option>Designation</option>
          <option>UI Intern</option>
        </select>
      </div>

      <div className="flex justify-center mt-8">
        <button className="bg-indigo-500 text-white px-10 py-2 rounded-lg">
          Save
        </button>
      </div>
    </div>
  );
};

export default ProfileEditForm;
