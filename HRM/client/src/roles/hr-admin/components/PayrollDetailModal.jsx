import React from 'react';

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function DownloadPayslipPDF(payroll) {
  // Build printable HTML matching the payslip design
  const monthLabel = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const allowances = Math.round(payroll.basicSalary * 0.1);
  // Ensure netSalary from data is honored: deductions = basic + allowances - net
  const deductions = Math.round(payroll.basicSalary + allowances - payroll.netSalary);

  const html = `
  <html>
  <head>
    <meta charset="utf-8" />
    <title>Payslip - ${payroll.id}</title>
    <style>
      body { font-family: Arial, Helvetica, sans-serif; padding: 24px; color: #111827 }
      .container { max-width: 720px; margin: 0 auto; border-radius: 12px; padding: 24px }
      .header { text-align: center; margin-bottom: 12px }
      .title { font-size: 20px; font-weight: 700 }
      .subtitle { color: #6B7280; margin-top: 4px }
      .hr { border-top: 1px solid #E5E7EB; margin: 18px 0 }
      .row { display: flex; justify-content: space-between; padding: 10px 0 }
      .label { color: #374151 }
      .value { font-weight: 600 }
      .positive { color: #10B981 }
      .negative { color: #EF4444 }
      .status { display:inline-block; padding:6px 10px; border-radius:8px; background:#ECFDF5; color:#10B981; font-weight:600 }
      .footer { margin-top: 20px; text-align: right }
      .company { font-weight:700; margin-top: 8px }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <div class="title">HR Management System</div>
        <div class="subtitle">Monthly Payslip</div>
      </div>

      <div class="hr"></div>

      <div>
        <div class="row"><div class="label">Employee ID:</div><div class="value">${payroll.id}</div></div>
        <div class="row"><div class="label">Full Name</div><div class="value">${payroll.name}</div></div>
        <div class="row"><div class="label">Month</div><div class="value">${monthLabel}</div></div>
        <div class="row"><div class="label">Status</div><div class="value"><span class="status">${payroll.status}</span></div></div>
      </div>

      <div class="hr"></div>

      <div class="company">HR Management System</div>
      <div style="margin-top:12px">
        <div class="row"><div class="label">Basic Salary</div><div class="value">${formatINR(payroll.basicSalary)}</div></div>
        <div class="row"><div class="label">Allowances</div><div class="value positive">+${formatINR(allowances)}</div></div>
        <div class="row"><div class="label">Deductions (Tax & Insurance)</div><div class="value negative">-${formatINR(deductions)}</div></div>
        <div class="hr"></div>
        <div class="row"><div class="label">Net Salary</div><div class="value">${formatINR(payroll.netSalary)}</div></div>
      </div>

    </div>
  </body>
  </html>
  `;

  const printWindow = window.open('', '_blank', 'width=900,height=700');
  if (!printWindow) {
    alert('Please allow popups to download the payslip.');
    return;
  }
  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
  // Give browser time to render before calling print
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
    // keep window open so user can save; optionally close after short delay
    // printWindow.close();
  }, 600);
}

export default function PayrollDetailModal({ isOpen, payroll, onClose }) {
  if (!isOpen || !payroll) return null;

  const allowances = Math.round(payroll.basicSalary * 0.1);
  const deductions = Math.round(payroll.basicSalary + allowances - payroll.netSalary);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-8 w-full max-w-2xl max-h-96 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Payslip Details</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="text-center mb-4">
          <div className="text-lg font-bold">HR Management System</div>
          <div className="text-sm text-gray-500">Monthly Payslip</div>
        </div>

        <div className="hr my-4" style={{ borderTop: '1px solid #E5E7EB' }} />

        <div className="space-y-3 mb-4">
          <div className="flex justify-between">
            <div className="text-sm text-gray-700">Employee ID:</div>
            <div className="text-sm font-medium text-gray-900">{payroll.id}</div>
          </div>
          <div className="flex justify-between">
            <div className="text-sm text-gray-700">Full Name</div>
            <div className="text-sm font-medium text-gray-900">{payroll.name}</div>
          </div>
          <div className="flex justify-between">
            <div className="text-sm text-gray-700">Month</div>
            <div className="text-sm font-medium text-gray-900">{new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })}</div>
          </div>
          <div className="flex justify-between">
            <div className="text-sm text-gray-700">Status</div>
            <div><span className="px-3 py-1 rounded-md" style={{ background: '#ECFDF5', color: '#10B981', fontWeight: 600 }}>{payroll.status}</span></div>
          </div>
        </div>

        <div className="hr my-4" style={{ borderTop: '1px solid #E5E7EB' }} />

        <div className="mb-6">
          <div className="text-sm font-semibold mb-3">HR Management System</div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <div className="text-sm text-gray-700">Basic Salary</div>
              <div className="text-sm font-medium text-gray-900">{formatINR(payroll.basicSalary)}</div>
            </div>
            <div className="flex justify-between">
              <div className="text-sm text-gray-700">Allowances</div>
              <div className="text-sm font-medium text-green-600">+{formatINR(allowances)}</div>
            </div>
            <div className="flex justify-between">
              <div className="text-sm text-gray-700">Deductions (Tax & Insurance)</div>
              <div className="text-sm font-medium text-red-600">-{formatINR(deductions)}</div>
            </div>
            <div className="flex justify-between pt-3 border-t border-gray-200 font-semibold">
              <div className="text-sm text-gray-900">Net Salary</div>
              <div className="text-sm text-green-600">{formatINR(payroll.netSalary)}</div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
          <button
            onClick={() => DownloadPayslipPDF(payroll)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
