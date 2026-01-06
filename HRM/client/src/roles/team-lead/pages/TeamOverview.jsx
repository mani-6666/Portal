import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function TeamOverview() {
  const members = [
    {
      name: "John Doe",
      role: "Software Engineer",
      email: "john.doe@company.com",
      phone: "+1234567890",
      dept: "Engineering",
      tasks: 2,
      status: "Active",
    },
    {
      name: "Robert Brown",
      role: "Senior Developer",
      email: "robert.b@company.com",
      phone: "+1234567890",
      dept: "Engineering",
      tasks: 1,
      status: "Active",
    },
    {
      name: "Jane Smith",
      role: "Product Manager",
      email: "jane.smith@company.com",
      phone: "+1234567890",
      dept: "Product",
      tasks: 1,
      status: "Active",
    },
    {
      name: "Michael Johnson",
      role: "UX Designer",
      email: "michael.j@company.com",
      phone: "+1234567890",
      dept: "Design",
      tasks: 1,
      status: "Active",
    },
    {
      name: "Emily Davis",
      role: "HR Manager",
      email: "emily.davis@company.com",
      phone: "+1234567890",
      dept: "HR",
      tasks: 0,
      status: "Active",
    },
    {
      name: "Sarah Wilson",
      role: "Marketing Specialist",
      email: "sarah.w@company.com",
      phone: "+1234567890",
      dept: "Marketing",
      tasks: 0,
      status: "On Leave",
    },
    {
      name: "David Martinez",
      role: "DevOps Engineer",
      email: "david.m@company.com",
      phone: "+1234567890",
      dept: "DevOps",
      tasks: 2,
      status: "Active",
    },
    {
      name: "Lisa Anderson",
      role: "Sales",
      email: "lisa.a@company.com",
      phone: "+1234567890",
      dept: "Sales",
      tasks: 1,
      status: "Active",
    },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 🔹 TOPBAR (FULL WIDTH) */}
      <Topbar />

      {/* 🔹 BODY */}
       <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-semibold">
            Team Overview
          </h1>
          <p className="text-gray-500 mb-6">
            View all team members and their status.
          </p>

          {/* Team Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {members.map((m, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-4">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={`https://i.pravatar.cc/40?img=${i + 10}`}
                    className="rounded-full"
                    alt={m.name}
                  />
                  <div>
                    <p className="font-medium">{m.name}</p>
                    <p className="text-xs text-gray-500">{m.role}</p>
                  </div>
                </div>

                <span
                  className={`text-xs px-2 py-1 rounded ${
                    m.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {m.status}
                </span>

                <div className="text-xs text-gray-500 mt-3 space-y-1">
                  <p>📧 {m.email}</p>
                  <p>📞 {m.phone}</p>
                  <p>🏢 {m.dept}</p>
                </div>

                <div className="flex justify-between items-center mt-4 text-xs">
                  <span>Attendance Today</span>
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded">
                    Present
                  </span>
                </div>

                <div className="flex justify-between text-xs mt-1">
                  <span>Active Tasks</span>
                  <span className="font-medium">{m.tasks}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Team Statistics */}
          <div className="bg-white rounded-xl shadow p-6 mt-8">
            <h3 className="font-semibold mb-4">
              Team Statistics
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard
                title="Present Today"
                value="5/6"
                color="bg-indigo-100 text-indigo-600"
              />
              <StatCard
                title="On Time"
                value="5/6"
                color="bg-green-100 text-green-600"
              />
              <StatCard
                title="Total Tasks"
                value="6"
                color="bg-purple-100 text-purple-600"
              />
              <StatCard
                title="Avg Performance"
                value="88%"
                color="bg-orange-100 text-orange-600"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------- Small Stat Card ---------- */

function StatCard({ title, value, color }) {
  return (
    <div className={`rounded-lg p-4 ${color}`}>
      <p className="text-sm">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
