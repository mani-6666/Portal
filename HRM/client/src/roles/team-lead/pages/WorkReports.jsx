import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { Eye, X } from "lucide-react";

export default function WorkReports() {
  const [openModal, setOpenModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  const reports = [
    {
      id: "WR001",
      employee: "John Doe",
      date: "2024-12-02",
      hours: "8h",
      tasks: 3,
      status: "Submitted",
      description: "Completed authentication module updates and code review",
    },
    {
      id: "WR002",
      employee: "Jane Smith",
      date: "2024-12-02",
      hours: "9h",
      tasks: 2,
      status: "Submitted",
      description: "Worked on UI bug fixes and dashboard layout",
    },
    {
      id: "WR003",
      employee: "Michael Johnson",
      date: "2024-12-01",
      hours: "7.5h",
      tasks: 4,
      status: "Approved",
      description: "Designed new dashboard mockups",
    },
    {
      id: "WR004",
      employee: "Emily Davis",
      date: "2024-12-01",
      hours: "9h",
      tasks: 4,
      status: "Approved",
      description: "HR documentation and team coordination",
    },
  ];

  const openDetails = (report) => {
    setSelectedReport(report);
    setOpenModal(true);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Topbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 p-6 overflow-y-auto">
          {/* Header */}
          <div className="mb-4">
            <h1 className="text-2xl font-semibold">Daily Work Reports</h1>
            <p className="text-gray-500">
              Review team members' daily work submissions.
            </p>
          </div>

          {/* FILTERS */}
          <div className="bg-white rounded-xl shadow p-4 mb-4">
            <div className="flex flex-wrap gap-3 items-center">
              <input
                type="date"
                className="border rounded-lg px-3 py-1.5 text-sm"
              />

              <select className="border rounded-lg px-3 py-1.5 text-sm">
                <option>All Employees</option>
                <option>John Doe</option>
                <option>Jane Smith</option>
                <option>Michael Johnson</option>
              </select>

              <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
                {reports.length} Reports
              </span>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-xl shadow p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-green-100 text-left">
                  <tr>
                    <th className="p-3">Report ID</th>
                    <th className="p-3">Employee</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Hours Worked</th>
                    <th className="p-3">Task Completed</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {reports.map((r) => (
                    <tr key={r.id} className="border-b last:border-none">
                      <td className="p-3">{r.id}</td>
                      <td className="p-3">{r.employee}</td>
                      <td className="p-3">{r.date}</td>
                      <td className="p-3">{r.hours}</td>
                      <td className="p-3">{r.tasks}</td>
                      <td className="p-3">
                        <span
                          className={`text-xs px-3 py-1 rounded-full ${
                            r.status === "Approved"
                              ? "bg-green-100 text-green-600"
                              : "bg-yellow-100 text-yellow-600"
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <Eye
                          size={18}
                          className="inline text-blue-600 cursor-pointer"
                          onClick={() => openDetails(r)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* VIEW DETAILS MODAL */}
      {openModal && selectedReport && (
        <ViewReportModal
          report={selectedReport}
          onClose={() => setOpenModal(false)}
        />
      )}
    </div>
  );
}

/* ---------------- MODAL ---------------- */

function ViewReportModal({ report, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <X size={18} />
        </button>

        <h2 className="text-lg font-semibold mb-4">Work Report Details</h2>

        <div className="space-y-2 text-sm">
          <Detail label="Report ID" value={report.id} />
          <Detail label="Employee" value={report.employee} />
          <Detail label="Date" value={report.date} />
          <Detail label="Tasks Completed" value={report.tasks} />
          <Detail label="Status" value={report.status} />
        </div>

        <div className="mt-4">
          <p className="text-sm font-medium mb-1">Work Description</p>
          <p className="text-sm bg-gray-100 p-3 rounded">
            {report.description}
          </p>
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
