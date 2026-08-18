import { useState } from "react";

function ToggleItem({ label, value, onChange, arrow }) {
  return (
    <div className="flex justify-between items-center px-4 py-4 lg:px-8 lg:py-6">
      <span className="text-gray-800 text-xs md:text-sm lg:text-xl">{label}</span>

      {arrow ? (
        <span className="text-gray-400 text-xl lg:text-3xl">›</span>
      ) : (
        <button
          onClick={onChange}
          className={`relative inline-flex h-6 w-11 md:h-7 md:w-12 lg:h-10 lg:w-16 items-center rounded-full transition ${
            value ? "bg-gray-900" : "bg-gray-300"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 md:h-5 md:w-5 lg:h-7 lg:w-7 transform rounded-full bg-white transition ${
              value ? "translate-x-5 md:translate-x-5 lg:translate-x-8" : "translate-x-1"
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
    <div className="w-full bg-white flex-1 flex flex-col">     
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
      <div className="p-6 space-y-4 mt-auto flex flex-col items-center">
        <button className="w-full md:w-1/2 lg:w-1/2 py-3 lg:py-5 text-sm md:text-base lg:text-2xl rounded-full border font-semibold shadow-md shadow-gray-400">
          Change PIN
        </button>

        <button className="w-full md:w-1/2 lg:w-1/2 py-3 lg:py-5 text-sm md:text-base lg:text-2xl rounded-full bg-gray-900 text-white font-semibold shadow-md shadow-gray-400">
          Change Password
        </button>
      </div>
    </div>
  );
}

export default SecuritySettings;