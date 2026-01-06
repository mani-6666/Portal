import React from 'react';

export default function DepartmentTable({ departments, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow">
      <table className="w-full">
        <thead>
          <tr className="bg-green-50 border-b border-gray-200">
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Code</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Manager</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Employee Count</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Budget</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {departments.map((dept) => (
            <tr key={dept.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">{dept.name}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{dept.code}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{dept.manager}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{dept.employeeCount}</td>
              <td className="px-6 py-4 text-sm text-gray-600">₹{dept.budget.toLocaleString('en-IN')}</td>
              <td className="px-6 py-4 text-sm">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onEdit(dept)}
                    className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                    title="Edit"
                  >
                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => onDelete(dept)}
                    className="p-1.5 hover:bg-red-50 rounded transition-colors"
                    title="Delete"
                  >
                    <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
