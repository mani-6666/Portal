import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  FileText,
  CalendarCheck,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r h-screen flex flex-col">
      
      {/* Navigation */}
      <nav className="px-3 py-4 space-y-2 text-sm">
        <SidebarItem
          to="/"
          icon={<LayoutDashboard size={18} />}
          label="Dashboard"
        />

        <SidebarItem
          to="/team"
          icon={<Users size={18} />}
          label="Team Overview"
        />

        <SidebarItem
          to="/tasks"
          icon={<ClipboardList size={18} />}
          label="Task Assignment"
        />

        <SidebarItem
          to="/reports"
          icon={<FileText size={18} />}
          label="Work Reports"
        />

        
      </nav>

      {/* Logout at Bottom */}
      <div className="mt-auto px-4 py-4 border-t">
        <button className="flex items-center gap-2 text-gray-500 hover:text-red-500 text-sm font-medium">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}

/* -------- Sidebar Item -------- */

function SidebarItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition
        ${
          isActive
            ? "bg-blue-50 text-blue-600 font-semibold"
            : "text-gray-700 font-medium hover:bg-gray-100"
        }`
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}
