import React from 'react';

function StatusBadge({ status }) {
  const styles = {
    'Paid': { bg: '#ECFDF5', color: '#10B981' },
    'Pending': { bg: '#FEF3C7', color: '#F59E0B' },
    'Failed': { bg: '#FEE2E2', color: '#EF4444' }
  };
  
  const style = styles[status] || styles['Pending'];
  
  return (
    <span
      className="px-3 py-1 rounded-full text-sm font-medium"
      style={{ background: style.bg, color: style.color }}
    >
      {status}
    </span>
  );
}

export default function PayrollTable({ payrollData = [], onView, onDownload }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ background: '#F0FDF4', borderBottom: '1px solid #E5E7EB' }}>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Employee ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Role</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Department</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Basic salary</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Net Salary</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payrollData.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{row.id}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{row.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{row.role}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{row.department}</td>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">₹{row.basicSalary.toLocaleString('en-IN')}</td>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">₹{row.netSalary.toLocaleString('en-IN')}</td>
                <td className="px-6 py-4 text-sm">
                  <StatusBadge status={row.status} />
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onView && onView(row)}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                      title="View"
                    >
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onDownload && onDownload(row)}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                      title="Download"
                    >
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
