import { X } from "lucide-react";

export default function AssignTaskModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-2xl p-6 relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Assign New Task</h2>
          <button onClick={onClose}>
            <X className="text-gray-500 hover:text-gray-700" />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Task Title */}
          <div>
            <label className="text-sm font-medium">Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium">Description</label>
            <textarea
              placeholder="Enter task description"
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm h-24 resize-none"
            />
          </div>

          {/* Assign To + Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Assign To</label>
              <select className="w-full border rounded-lg px-3 py-2 mt-1 text-sm">
                <option>Select Employee</option>
                <option>John Doe</option>
                <option>Jane Smith</option>
                <option>Michael Johnson</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Priority</label>
              <select className="w-full border rounded-lg px-3 py-2 mt-1 text-sm">
                <option>Medium</option>
                <option>High</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          {/* Deadline */}
          <div>
            <label className="text-sm font-medium">Deadline</label>
            <input
              type="date"
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-sm"
          >
            Cancel
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
            Assign Task
          </button>
        </div>
      </div>
    </div>
  );
}
