import React from "react";
import {
  FaUser,
  FaCreditCard,
  FaBell,
  FaShieldAlt,
  FaLanguage,
  FaMoon,
  FaFileAlt,
  FaQuestionCircle,
  FaUserPlus,
  FaPowerOff,
  FaChevronRight,
  FaCamera,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();
  const menuItemStyle = {
    display: "flex",
    alignItems: "center",
    padding: "12px 0",
    fontSize: 14,
    cursor: "pointer",
  };

  const iconStyle = {
    marginRight: 12,
    color: "#2f2f6f",
  };

  const menuItems = [
  {
    label: "Edit Profile",
    icon: <FaUser />,
    onClick: () => navigate("/Page36"),
  },
  {
    label: "Payment Option",
    icon: <FaCreditCard />,
    onClick: () => navigate("/Page21"),
  },
  {
    label: "Notifications",
    icon: <FaBell />,
    onClick: () => navigate("/Page40"),
  },
  

  {

    label:"Security",
    icon: <FaShieldAlt/>,
    onClick: () => navigate("/Page44")
  },

 
  {
    label: "Language",
    icon: <FaLanguage />,
    value: "English (US)",
    onClick: () => alert("Language clicked"),
  },

   {

    label: "Terms and condition",
    icon: <FaShieldAlt />,
    onClick: () => navigate("/Page39"),

  },

  {

    label: "Help center",
    icon: <FaQuestionCircle />,
    onClick: () => navigate("/Page98"),

  },

  {

    label: "Invite friends",
    icon: <FaFileAlt />,
    onClick: () => navigate("/Page48"),

  },

  {
    label: "Logout",
    icon: <FaPowerOff />,
    onClick: () => {
      alert("Logged out");
      navigate("/");
    },
  },
];


  return (
    <div
      style={{
        minHeight: "100vh",
        background: "transparent",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "min(450px, 90vw)",
          background: "#fff",
          borderRadius: 14,
          padding: 20,
          boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        }}
      >
        {/* Profile Section */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <img
              src="/image/img.avif"
              alt="Profile"
              style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                border: "3px solid #2fa67a",
                objectFit: "cover",
              }}
            />

            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                background: "#fff",
                borderRadius: "50%",
                padding: 6,
              }}
            >
              <FaCamera size={14} />
            </div>
          </div>

          <div style={{ fontWeight: 600, fontSize: 16, marginTop: 10 }}>
            James S. Hernandez
          </div>
          <div style={{ fontSize: 12, color: "#777" }}>
            hernandex.redial@gmail.ac.in
          </div>
        </div>

        {/* Menu Section */}
        <div>
          {menuItems.map((item, index) => (
            <div
             key={index}
             style={menuItemStyle}
             onClick={item.onClick}
             >
              
              <span style={iconStyle}>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>

              {item.value && (
                <span
                  style={{
                    fontSize: 12,
                    color: "#777",
                    marginRight: 6,
                  }}
                >
                  {item.value}
                </span>
              )}

              <FaChevronRight size={12} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
