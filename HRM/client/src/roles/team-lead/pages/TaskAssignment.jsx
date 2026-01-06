import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import AssignTaskModal from "../components/AssignTaskModal";

export default function TaskAssignment() {
  // ✅ FIX 1: define modal state
  const [openModal, setOpenModal] = useState(false);

  // ✅ FIX 2: define departments data
  const departments = [
    {
      name: "Engineering",
      code: "ENG",
      manager: "Robert Brown",
      lead: "Alex Thompson",
      employees: 45,
    },
    {
      name: "Product",
      code: "PRD",
      manager: "Jane Smith",
      lead: "David Chen",
      employees: 12,
    },
    {
      name: "Design",
      code: "DSN",
      manager: "Michael Johnson",
      lead: "Rachel Green",
      employees: 8,
    },
    {
      name: "HR",
      code: "HRM",
      manager: "Emily Davis",
      lead: "Jennifer Lopez",
      employees: 6,
    },
    {
      name: "Marketing",
      code: "MKT",
      manager: "Sarah Wilson",
      lead: "Brian Clark",
      employees: 15,
    },
    {
      name: "Sales",
      code: "SLS",
      manager: "Lisa Anderson",
      lead: "Robert Smith",
      employees: 22,
    },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Topbar */}
      <Topbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-semibold">Task Assignment</h1>
              <p className="text-gray-500">
                Assign and manage tasks for your team.
              </p>
            </div>

            {/* Assign Task Button */}
            <button
              onClick={() => setOpenModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
            >
              Assign Task
            </button>
          </div>

          {/* Department Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dep) => (
              <div
                key={dep.code}
                className="bg-white rounded-xl shadow-sm p-5 border"
              >
                <h3 className="font-semibold text-lg">{dep.name}</h3>
                <p className="text-xs text-gray-400 mb-3">
                  Code: {dep.code}
                </p>

                <div className="text-sm space-y-1 text-gray-600">
                  <p>👤 Manager: {dep.manager}</p>
                  <p>🧑‍💼 Team Lead: {dep.lead}</p>
                  <p>👥 {dep.employees} Employees</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* ✅ Modal Render */}
      {openModal && (
        <AssignTaskModal onClose={() => setOpenModal(false)} />
      )}
    </div>
  );
}
