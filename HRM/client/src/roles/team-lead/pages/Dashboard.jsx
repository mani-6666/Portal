import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import {
  Calendar,
  Clock,
  Sun,
  Moon,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

export default function Dashboard() {
  const [mode, setMode] = useState("day");

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Topbar */}
      <Topbar />

      {/* Body */}
       <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 p-6 overflow-y-auto">
          {/* Header */}
          <h1 className="text-2xl font-semibold">Team Lead Dashboard</h1>
          <p className="text-gray-500 mb-4">
            Welcome back! Team Lead Anand Mishra.
          </p>

          {/* Date & Time Bar */}
          <div className="flex items-center justify-between bg-white rounded-lg shadow px-4 py-3 mb-6">
            <div className="flex items-center gap-6 text-sm text-gray-700">
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                Tuesday, December 23, 2025
              </span>

              <span className="flex items-center gap-2">
                <Clock size={16} />
                {mode === "day" ? "10:15:15 AM" : "08:31:33 PM"}
              </span>
            </div>

            <button
              onClick={() =>
                setMode(mode === "day" ? "night" : "day")
              }
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm text-white ${
                mode === "day"
                  ? "bg-indigo-500"
                  : "bg-purple-600"
              }`}
            >
              {mode === "day" ? (
                <>
                  <Sun size={14} /> Day Time
                </>
              ) : (
                <>
                  <Moon size={14} /> Night Time
                </>
              )}
            </button>
          </div>

          {/* Schedule & Appointments */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="font-semibold text-lg">
                  Schedule & Appointments
                </h2>
                <p className="text-sm text-gray-500">
                  Manage your schedule and upcoming appointments
                </p>
              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                <Plus size={14} /> Add New
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Calendar */}
              <div>
                <p className="text-sm font-medium mb-2">July 2024</p>
                <div className="grid grid-cols-7 gap-2 text-xs text-center">
                  {["S", "M", "T", "W", "T", "F", "S"].map(
                    (d) => (
                      <span
                        key={d}
                        className="text-gray-400"
                      >
                        {d}
                      </span>
                    )
                  )}

                  {[...Array(31)].map((_, i) => (
                    <span
                      key={i}
                      className={`p-2 rounded cursor-pointer ${
                        i === 11 || i === 14
                          ? "bg-blue-600 text-white"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>

              {/* Upcoming Events */}
              <div className="md:col-span-2 space-y-4">
                <EventCard
                  title="Team Meeting"
                  date="15 July 2024"
                  time="09:10 AM - 10:50 PM"
                  color="blue"
                />

                <EventCard
                  title="Performance Review"
                  date="20 July 2024"
                  time="09:10 AM - 10:50 PM"
                  color="indigo"
                />

                <EventCard
                  title="Department Sync"
                  date="07 July 2024 - 09 July 2024"
                  time="09:10 AM - 10:50 PM"
                  color="red"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------- Event Card ---------------- */

function EventCard({ title, date, time, color }) {
  const colors = {
    blue: "border-blue-500 bg-blue-50",
    indigo: "border-indigo-500 bg-indigo-50",
    red: "border-red-500 bg-red-50",
  };

  return (
    <div
      className={`flex justify-between items-center border-l-4 p-4 rounded-lg ${colors[color]}`}
    >
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-xs text-gray-500">{date}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>

      <div className="flex gap-2 text-gray-400">
        <Pencil size={16} className="cursor-pointer hover:text-blue-600" />
        <Trash2 size={16} className="cursor-pointer hover:text-red-600" />
      </div>
    </div>
  );
}
