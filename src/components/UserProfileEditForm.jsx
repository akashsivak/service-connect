import React, { useState, useRef } from "react";
import { FaCamera, FaEnvelope, FaArrowRight } from "react-icons/fa";

function App() {
  const [profileImage, setProfileImage] = useState("/image/img.avif");
  const fileInputRef = useRef(null);

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#e9edf3",
      display: "flex",
      justifyContent: "center",
      paddingTop: 30,
      fontFamily: "Arial, sans-serif",
    },
    container: {
      width: "min(420px, 92vw)",
    },
    field: {
      height: 48,
      background: "#fff",
      borderRadius: 14,
      display: "flex",
      alignItems: "center",
      padding: "0 12px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      marginBottom: 16,
    },
    input: {
      border: "none",
      outline: "none",
      flex: 1,
      fontSize: 13,
      background: "transparent",
    },
    button: {
      marginTop: 28,
      height: 52,
      background: "#1f2430",
      borderRadius: 30,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontWeight: 600,
      position: "relative",
      cursor: "pointer",
    },
    arrowCircle: {
      position: "absolute",
      right: 6,
      width: 40,
      height: 40,
      background: "#fff",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Profile Image */}
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <img
              src={profileImage}
              alt="Profile"
              style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />

            <div
              onClick={() => fileInputRef.current.click()}
              style={{
                position: "absolute",
                bottom: 4,
                right: 4,
                background: "#fff",
                borderRadius: "50%",
                padding: 5,
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                cursor: "pointer",
              }}
            >
              <FaCamera size={12} />
            </div>

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              style={{ display: "none" }}
            />
          </div>
        </div>

        {/* Full Name */}
        <div style={styles.field}>
          <input style={styles.input} placeholder="Full Name" />
        </div>

        {/* Nick Name */}
        <div style={styles.field}>
          <input style={styles.input} placeholder="Nick Name" />
        </div>

        {/* Date of Birth */}
        <div style={styles.field}>
          <input type="date" style={styles.input} />
        </div>

        {/* Email */}
        <div style={styles.field}>
          <FaEnvelope size={14} color="#777" />
          <input style={styles.input} placeholder="Email" />
        </div>

        {/* Phone Number */}
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <div
            style={{
              ...styles.field,
              width: 80,
              padding: "0 8px",
              marginBottom: 0,
            }}
          >
            <select
              style={{
                ...styles.input,
                fontSize: 12,
                padding: 0,
              }}
            >
              <option>IN +91</option>
              <option>US +1</option>
              <option>UK +44</option>
            </select>
          </div>

          <div style={{ ...styles.field, flex: 1, marginBottom: 0 }}>
            <input style={styles.input} placeholder="724-848-1225" />
          </div>
        </div>

        {/* Gender */}
        <div style={styles.field}>
          <select style={styles.input}>
            <option>Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        {/* Role */}
        <div style={styles.field}>
          <input style={styles.input} placeholder="Student" />
        </div>

        {/* Update Button */}
        <div style={styles.button}>
          Update
          <div style={styles.arrowCircle}>
            <FaArrowRight color="#1f2430" size={16} />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
