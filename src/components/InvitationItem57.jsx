import React from "react";

function InvitationItem() {
  const contacts = [
    { name: "Virginia M. Patterson", phone: "(+1) 702-897-7965", invited: true },
    { name: "Dominick S. Jenkins", phone: "(+1) 702-897-7965", invited: false },
    { name: "Duncan E. Hoffman", phone: "(+1)b727-688-4052", invited: false },
    { name: "Roy R. McCraney", phone: "(+1) 601-897-1714", invited: true },
    { name: "Janice R. Norris", phone: "(+1) 802-312-3206", invited: false },
  ];

  return (
    <div className="w-full flex flex-col bg-[#DEDCDC]">
      {/* CONTACT LIST */}
      <div className="flex flex-col pt-3">
        {contacts.map((contact, index) => (
          <div
            key={index}
            className="flex items-center gap-3 md:gap-4 lg:gap-5 px-4 md:px-6 lg:px-8 py-3 md:py-4 mx-4 my-1 md:my-2 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            {/* AVATAR */}
            <div className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full bg-gray-700 flex-shrink-0 border-2 border-gray-400" />

            {/* NAME + PHONE */}
            <div className="flex-1 min-w-0">
              <p className="text-sm md:text-base lg:text-lg font-semibold text-gray-800">
                {contact.name}
              </p>
              <p className="text-xs md:text-sm lg:text-base text-gray-500">
                {contact.phone}
              </p>
            </div>

            {/* INVITE BUTTON */}
            {contact.invited ? (
              <button className="px-4 md:px-5 py-1.5 md:py-2 bg-[#1C1B1F] text-white text-xs md:text-sm font-medium rounded-full hover:bg-gray-700 transition-colors">
                Invite
              </button>
            ) : (
              <button className="px-4 md:px-5 py-1.5 md:py-2 border-2 border-[#1C1B1F] text-[#1C1B1F] text-xs md:text-sm font-medium rounded-full hover:bg-gray-100 transition-colors">
                Invite
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default InvitationItem;