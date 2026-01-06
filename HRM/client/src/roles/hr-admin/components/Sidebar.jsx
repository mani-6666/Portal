import React from "react";
import {
  Squares2X2Icon,
  UserIcon,
  UsersIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

export default function Sidebar({
  activePage = "dashboard",
  onNavigate = () => {},
}) {
  return (
    <aside className="w-64 bg-white border-r flex flex-col justify-between">
      {/* LOGO */}
      <div>
        <div className="flex items-center gap-3 px-6 py-6 border-b">
          <div
            className="flex items-center justify-center font-semibold text-sm"
            style={{
              background: "#1560FF",
              color: "#FFFFFF",
              width: 44,
              height: 44,
              borderRadius: 8,
            }}
          >
            HR
          </div>
          <div className="text-lg font-semibold tracking-wide text-[#1560FF]">
            HR SYSTEM
          </div>
        </div>

        {/* MENU */}
        <nav className="mt-6 space-y-2 px-4 text-sm">
          {/* Dashboard */}
          <button
            onClick={() => onNavigate("dashboard")}
            className="flex items-center gap-4 p-3 rounded-lg font-medium w-full text-left"
            style={
              activePage === "dashboard"
                ? { background: "rgba(21,96,255,0.06)", color: "#1560FF" }
                : { color: "#111827" }
            }
          >
            <Squares2X2Icon
              className="w-5 h-5"
              style={{
                color: activePage === "dashboard" ? "#1560FF" : "#111827",
              }}
            />
            <span>Dashboard</span>
          </button>

          {/* My Attendance */}
          <button
            onClick={() => onNavigate("attendance")}
            className="flex items-center gap-4 p-3 rounded-lg font-medium w-full text-left"
            style={
              activePage === "attendance"
                ? { background: "rgba(21,96,255,0.06)", color: "#1560FF" }
                : { color: "#111827" }
            }
          >
            <UserIcon
              className="w-5 h-5"
              style={{
                color: activePage === "attendance" ? "#1560FF" : "#111827",
              }}
            />
            <span>My Attendance</span>
          </button>

          {/* Employee Management */}
          <button
            onClick={() => onNavigate("employees")}
            className="flex items-center gap-4 p-3 rounded-lg font-medium w-full text-left"
            style={
              activePage === "employees"
                ? { background: "rgba(21,96,255,0.06)", color: "#1560FF" }
                : { color: "#111827" }
            }
          >
            <UsersIcon
              className="w-5 h-5"
              style={{
                color: activePage === "employees" ? "#1560FF" : "#111827",
              }}
            />
            <span>Employee Management</span>
          </button>

          {/* Department Management */}
          <button
            onClick={() => onNavigate("departments")}
            className="flex items-center gap-4 p-3 rounded-lg font-medium w-full text-left"
            style={
              activePage === "departments"
                ? { background: "rgba(21,96,255,0.06)", color: "#1560FF" }
                : { color: "#111827" }
            }
          >
            <BuildingOfficeIcon
              className="w-5 h-5"
              style={{
                color: activePage === "departments" ? "#1560FF" : "#111827",
              }}
            />
            <span>Department Management</span>
          </button>

          {/* Payroll */}
          <button
            onClick={() => onNavigate("payroll")}
            className="flex items-center gap-4 p-3 rounded-lg font-medium w-full text-left"
            style={
              activePage === "payroll"
                ? { background: "rgba(21,96,255,0.06)", color: "#1560FF" }
                : { color: "#111827" }
            }
          >
            <CurrencyDollarIcon
              className="w-5 h-5"
              style={{
                color: activePage === "payroll" ? "#1560FF" : "#111827",
              }}
            />
            <span>Payroll</span>
          </button>
        </nav>
      </div>

      {/* LOGOUT */}
      <div className="px-6 py-4 border-t text-sm">
        <button className="flex items-center gap-3 text-gray-600 hover:text-black">
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
