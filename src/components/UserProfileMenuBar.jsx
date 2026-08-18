import React from "react";
import { FaUser, FaHome, FaCalendarCheck, FaTools, FaCogs, FaExclamationCircle, FaEnvelope, FaCog, FaMoneyBill, FaHistory, FaQuestionCircle, FaFileContract, FaInfoCircle, FaUserPlus, FaSignOutAlt, FaChevronRight, } from "react-icons/fa";

function App() {
  const menu = [
    { icon: <FaUser />, text: "My Profile", active: true },
    { icon: <FaHome />, text: "Home" },
    { icon: <FaCalendarCheck />, text: "Bookings" },
    { icon: <FaTools />, text: "Active Services" },
    { icon: <FaCogs />, text: "Services" },
    { icon: <FaExclamationCircle />, text: "Complaints" },
    { icon: <FaEnvelope />, text: "Message" },
    { icon: <FaCog />, text: "Settings" },
    { icon: <FaMoneyBill />, text: "Transaction" },
    { icon: <FaHistory />, text: "History" },
    { icon: <FaQuestionCircle />, text: "Help Center" },
    { icon: <FaFileContract />, text: "Terms & Conditions" },
    { icon: <FaInfoCircle />, text: "About Us" },
    { icon: <FaUserPlus />, text: "Invite a Friend" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#2c2f38",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
        padding: "16px",
        width: "280px",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <div style={{ position: "relative", marginRight: "10px" }}>
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              background: "#555",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              top: "2px",
              right: "2px",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#2ecc71",
            }}
          ></div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: "600", color: "#ff6b6b" }}>
            Stone Stellar
          </div>
          <div style={{ fontSize: "12px", color: "#f1c40f" }}>
            UID: CU102
          </div>
          <div style={{ fontSize: "12px", color: "#2ecc71" }}>
            Online
          </div>
        </div>
        <FaChevronRight />
      </div>

      {/* Menu */}
      {menu.map((item, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px 12px",
            borderRadius: "8px",
            background: item.active ? "#9e9e9e" : "transparent",
            color: item.active ? "#000" : "#fff",
            marginBottom: "6px",
            fontSize: "14px",
          }}
        >
          <span style={{ marginRight: "10px" }}>{item.icon}</span>
          {item.text}
        </div>
      ))}

      {/* Logout */}
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "14px",
        }}
      >
        <FaSignOutAlt />
        Logout
      </div>
    </div>
  );
}

export default App;
