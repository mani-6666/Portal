import React, { useState } from "react";
import { BellIcon, Cog6ToothIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import NotificationModal from "./NotificationModal";
import SettingsModal from "./SettingsModal";

export default function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  return (
    <>
      <header
        className="bg-white px-6 py-3 flex items-center justify-between"
        style={{ borderBottom: '1px solid #E9ECEF' }}
      >
        {/* Left placeholder (logo moved to sidebar) */}
        <div style={{ width: 0 }} />

        {/* Center: large rounded search aligned to content width */}
        <div className="flex-1 flex">
          <div className="app-container flex justify-center">
            <div className="relative" style={{ width: '520px', minWidth: '360px', maxWidth: '720px' }}>
              <span className="absolute" style={{ left: 16, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }}>
                <MagnifyingGlassIcon className="w-5 h-5" />
              </span>
              <input
                placeholder="Search"
                className="w-full rounded-full text-sm outline-none"
                style={{
                  border: '1px solid #E6E6E9',
                  background: '#FFFFFF',
                  padding: '8px 18px 8px 44px',
                  height: '36px'
                }}
              />
            </div>
          </div>
        </div>

        {/* Right: toggle, bell, settings, avatar */}
        <div className="flex items-center gap-4">
          {/* Toggle (on) visually matching Figma */}
          <div
            className="flex items-center p-0.5"
            style={{ width: '46px', height: '26px', borderRadius: '999px', background: '#1560FF' }}
          >
            <div style={{ marginLeft: 'auto', width: '18px', height: '18px', borderRadius: '999px', background: '#FFFFFF', boxShadow: '0 1px 4px rgba(2,6,23,0.12)', marginRight: 4 }} />
          </div>

          {/* Bell with red badge */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(true)}
              className="p-2 rounded-full hover:bg-gray-50 transition-colors"
              style={{ display: 'flex', alignItems: 'center' }}
            >
              <BellIcon className="w-5 h-5 text-gray-700" />
            </button>
            <span
              className="absolute"
              style={{
                top: -4,
                right: -4,
                width: 10,
                height: 10,
                borderRadius: 10,
                background: '#FF3B30',
                border: '2px solid #FFFFFF',
                boxSizing: 'content-box'
              }}
            />
          </div>

          {/* Settings */}
          <button
            onClick={() => setShowSettings(true)}
            className="p-2 rounded-full hover:bg-gray-50 transition-colors"
          >
            <Cog6ToothIcon className="w-5 h-5 text-gray-700" />
          </button>

          {/* Avatar */}
          <div style={{ width: 40, height: 40, borderRadius: '999px', overflow: 'hidden', boxShadow: '0 1px 6px rgba(2,6,23,0.06)' }}>
            <img src="https://i.pravatar.cc/40?img=12" alt="avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Modals */}
      <NotificationModal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </>
  );
}
