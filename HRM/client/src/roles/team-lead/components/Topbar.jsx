import { Bell, Settings } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 w-full bg-white border-b flex items-center justify-between px-6">
      {/* Left - Logo */}
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 text-white text-sm font-bold px-2 py-1 rounded">
          HR
        </div>
        <span className="font-semibold text-blue-600">
          HR SYSTEM
        </span>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-6">
        {/* Toggle */}
        <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
          <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-0.5"></div>
        </div>

        {/* Notification */}
        <div className="relative cursor-pointer">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>

        {/* Settings */}
        <Settings size={18} className="text-gray-600 cursor-pointer" />

        {/* Profile */}
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-8 h-8 rounded-full cursor-pointer"
        />
      </div>
    </header>
  );
}
