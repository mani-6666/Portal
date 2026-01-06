import React from 'react';

export default function DepartmentCard({ department = {}, isSelected = false, onEdit = () => {}, onDelete = () => {} }) {
  const {
    name = 'Untitled Department',
    code = 'N/A',
    manager = 'Unassigned',
    employeeCount = 0,
    budget = null,
  } = department || {};

  const budgetDisplay = (() => {
    const b = Number(budget);
    if (!isFinite(b) || b === null) return '—';
    // convert to lakhs (1 L = 100,000)
    return `₹${(b / 100000).toFixed(1)}L`;
  })();

  return (
    <div
      className={`p-5 rounded-lg border-2 transition-all ${
        isSelected
          ? 'border-blue-500 bg-white shadow-lg'
          : 'border-gray-200 bg-white hover:border-gray-300'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500">Code: {code}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(department)}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
            title="Edit"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(department)}
            className="p-1 hover:bg-red-50 rounded transition-colors"
            title="Delete"
          >
            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-gray-700">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-sm">Manager: {manager}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3.914a3 3 0 01-2.973-2.373A25.236 25.236 0 0012 15.75c4.3 0 8.396.508 12.281 1.494A3 3 0 0121.086 21H15z" />
          </svg>
          <span className="text-sm">{employeeCount} Employees</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLineCap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm">Budget: {budgetDisplay}</span>
        </div>
      </div>
    </div>
  );
}
