const tasks = [
  {
    id: "TSK001",
    title: "Update user authentication flow",
    assignee: "John Doe",
    priority: "High",
    status: "In Progress",
    deadline: "2024-12-10",
    progress: 60,
  },
  {
    id: "TSK002",
    title: "Design new dashboard mockups",
    assignee: "Michael Johnson",
    priority: "Medium",
    status: "To Do",
    deadline: "2024-12-15",
    progress: 0,
  },
  {
    id: "TSK003",
    title: "Implement payment gateway",
    assignee: "Robert Brown",
    priority: "High",
    status: "In Progress",
    deadline: "2024-12-10",
    progress: 75,
  },
  {
    id: "TSK004",
    title: "Write API documentation",
    assignee: "David Martinez",
    priority: "Low",
    status: "To Do",
    deadline: "2024-12-15",
    progress: 0,
  },
  {
    id: "TSK005",
    title: "Conduct user research",
    assignee: "Jane Smith",
    priority: "Medium",
    status: "Done",
    deadline: "2024-12-10",
    progress: 0,
  },
];

export default function TaskTable() {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <table className="w-full text-sm">
        <thead className="bg-green-50 text-left">
          <tr>
            <th className="p-3">Task ID</th>
            <th className="p-3">Title</th>
            <th className="p-3">Assign To</th>
            <th className="p-3">Priority</th>
            <th className="p-3">Status</th>
            <th className="p-3">Deadline</th>
            <th className="p-3">Progress</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="border-b">
              <td className="p-3">{task.id}</td>
              <td className="p-3">{task.title}</td>
              <td className="p-3">{task.assignee}</td>

              <td className="p-3">
                <span className={`px-2 py-1 rounded text-xs ${priorityColor(task.priority)}`}>
                  {task.priority}
                </span>
              </td>

              <td className="p-3">
                <span className={`px-2 py-1 rounded text-xs ${statusColor(task.status)}`}>
                  {task.status}
                </span>
              </td>

              <td className="p-3">{task.deadline}</td>

              <td className="p-3">
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-gray-200 h-2 rounded">
                    <div
                      className="bg-blue-600 h-2 rounded"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                  <span>{task.progress}%</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function priorityColor(priority) {
  if (priority === "High") return "bg-red-100 text-red-600";
  if (priority === "Medium") return "bg-orange-100 text-orange-600";
  return "bg-gray-200 text-gray-600";
}

function statusColor(status) {
  if (status === "In Progress") return "bg-blue-100 text-blue-600";
  if (status === "Done") return "bg-green-100 text-green-600";
  return "bg-gray-200 text-gray-600";
}
