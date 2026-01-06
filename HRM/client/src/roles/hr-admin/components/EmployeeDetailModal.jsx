import React from 'react';

function StatusBadge({ status }) {
  const map = {
    'Active': { bg: '#ECFDF5', color: '#10B981' },
    'On Leave': { bg: '#FFF7ED', color: '#F59E0B' },
    'Inactive': { bg: '#FEE2E2', color: '#EF4444' }
  };
  const s = map[status] || { bg: '#F3F4F6', color: '#6B7280' };
  return (
    <span style={{ background: s.bg, color: s.color, padding: '6px 12px', borderRadius: 6, fontSize: 14, fontWeight: 500, display: 'inline-block' }}>
      {status}
    </span>
  );
}

export default function EmployeeDetailModal({ isOpen, employee, onClose }) {
  if (!isOpen || !employee) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-8 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Employee Details</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-start py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Employee ID:</span>
            <span className="text-sm text-gray-900 font-semibold">{employee.id}</span>
          </div>

          <div className="flex justify-between items-start py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Full Name</span>
            <span className="text-sm text-gray-900 font-semibold">{employee.name}</span>
          </div>

          <div className="flex justify-between items-start py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Email</span>
            <span className="text-sm text-gray-900">{employee.email}</span>
          </div>

          <div className="flex justify-between items-start py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Phone</span>
            <span className="text-sm text-gray-900">{employee.phone}</span>
          </div>

          <div className="flex justify-between items-start py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Role</span>
            <span className="text-sm text-gray-900">{employee.role}</span>
          </div>

          <div className="flex justify-between items-start py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Department</span>
            <span className="text-sm text-gray-900">{employee.department}</span>
          </div>

          <div className="flex justify-between items-start py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Status</span>
            <StatusBadge status={employee.status} />
          </div>

          <div className="flex justify-between items-start py-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Join Date</span>
            <span className="text-sm text-gray-900">{employee.joinDate}</span>
          </div>

          <div className="flex justify-between items-start py-3">
            <span className="text-sm font-medium text-gray-700">Salary</span>
            <span className="text-sm text-gray-900 font-semibold">₹{employee.salary.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="flex justify-end mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
