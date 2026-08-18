import { useState } from "react";

function ToggleItem({ label, value, onChange, arrow }) {
  return (
    <div className="flex justify-between items-center px-4 py-4 border-b">
      <span className="text-gray-800">{label}</span>

      {arrow ? (
        <span className="text-gray-400 text-xl">›</span>
      ) : (
        <button
          onClick={onChange}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
            value ? "bg-gray-900" : "bg-gray-300"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
              value ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      )}
    </div>
  );
}

function SecuritySettings() {
  const [security, setSecurity] = useState({
    rememberMe: true,
    biometric: true,
    faceId: false,
  });

  const toggle = key =>
    setSecurity({ ...security, [key]: !security[key] });

  return (
   
   <div className="w-full min-h-screen flex flex-col bg-gray-200 y-4">

      {/* Settings */}
      <ToggleItem
        label="Remember Me"
        value={security.rememberMe}
        onChange={() => toggle("rememberMe")}
      />

      <ToggleItem
        label="Biometric ID"
        value={security.biometric}
        onChange={() => toggle("biometric")}
      />

      <ToggleItem
        label="Face ID"
        value={security.faceId}
        onChange={() => toggle("faceId")}
      />

      <ToggleItem label="Google Authenticator" arrow />

      {/* Buttons */}
      <div className="p-6 space-y-4">
        <button className="w-full py-3 rounded-full border font-semibold">
          Change PIN
        </button>

        <button className="w-full py-3 rounded-full bg-gray-900 text-white font-semibold">
          Change Password
        </button>
      </div>
    </div>
  );
}

export default SecuritySettings;
