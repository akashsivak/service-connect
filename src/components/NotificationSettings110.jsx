import { useState } from "react";

function SettingItem({ label, value, onChange }) {
  return (
    <div className="flex justify-between items-center px-4 py-4 lg:px-8 lg:py-6">
      <span className="text-black text-xs md:text-sm lg:text-xl">{label}</span>

      <button
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 md:h-7 md:w-12 lg:h-10 lg:w-16 items-center rounded-full transition-colors duration-300 ${
          value ? "bg-black" : "bg-gray-300"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 md:h-5 md:w-5 lg:h-7 lg:w-7 transform rounded-full bg-white transition-transform duration-300 ${
            value ? "translate-x-5 md:translate-x-5 lg:translate-x-8" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

function NotificationSettings() {
  const [settings, setSettings] = useState({
    specialOffers: true,
    sound: true,
    vibrate: false,
    general: true,
    promo: false,
    payment: true,
    update: true,
    service: false,
    tips: false,
  });

  const toggle = key => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="w-full">
        <SettingItem label="Special Offers" value={settings.specialOffers} onChange={() => toggle("specialOffers")} />
        <SettingItem label="Sound" value={settings.sound} onChange={() => toggle("sound")} />
        <SettingItem label="Vibrate" value={settings.vibrate} onChange={() => toggle("vibrate")} />
        <SettingItem label="General Notification" value={settings.general} onChange={() => toggle("general")} />
        <SettingItem label="Promo & Discount" value={settings.promo} onChange={() => toggle("promo")} />
        <SettingItem label="Payment Options" value={settings.payment} onChange={() => toggle("payment")} />
        <SettingItem label="App Update" value={settings.update} onChange={() => toggle("update")} />
        <SettingItem label="New Service Available" value={settings.service} onChange={() => toggle("service")} />
        <SettingItem label="New Tips Available" value={settings.tips} onChange={() => toggle("tips")} />
      </div>
    </div>
  );
}

export default NotificationSettings;