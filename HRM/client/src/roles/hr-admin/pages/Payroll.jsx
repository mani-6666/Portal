import React, { useState } from 'react';
import PayrollStatCard from '../components/PayrollStatCard';
import PayrollTable from '../components/PayrollTable';
import PayrollDetailModal from '../components/PayrollDetailModal';
import payrollData from '../data/payroll';

export default function Payroll() {
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState(null);

  // Calculate totals
  const totalPayroll = payrollData.reduce((sum, emp) => sum + emp.basicSalary, 0);
  const averageSalary = Math.round(totalPayroll / payrollData.length);
  const totalEmployees = payrollData.length;
  const processed = payrollData.filter(emp => emp.status === 'Paid').length;

  const handleViewPayroll = (payroll) => {
    setSelectedPayroll(payroll);
    setShowDetailModal(true);
  };

  const handleExportReport = () => {
    // Export payrollData as CSV
    const headers = [
      'Employee ID',
      'Name',
      'Role',
      'Department',
      'Basic Salary',
      'Net Salary',
      'Status'
    ];

    const rows = payrollData.map((p) => [
      p.id,
      p.name,
      p.role,
      p.department,
      p.basicSalary,
      p.netSalary,
      p.status
    ]);

    const escapeCell = (cell) => `"${String(cell).replace(/"/g, '""')}"`;

    const csv = [headers, ...rows].map((r) => r.map(escapeCell).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payroll_report_${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPayslip = (payroll) => {
    // Create a simple payslip text
    const payslipContent = `
PAYROLL SLIP
=====================================
Employee ID: ${payroll.id}
Name: ${payroll.name}
Department: ${payroll.department}
Position: ${payroll.role}

SALARY BREAKDOWN:
Basic Salary: ₹${payroll.basicSalary.toLocaleString('en-IN')}
Deductions: -₹${Math.round(payroll.basicSalary * 0.1).toLocaleString('en-IN')}
Tax: -₹${Math.round(payroll.basicSalary * 0.05).toLocaleString('en-IN')}
=====================================
Net Salary: ₹${payroll.netSalary.toLocaleString('en-IN')}
Status: ${payroll.status}
Date: ${new Date().toLocaleDateString('en-IN')}
    `;

    // Create blob and download
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(payslipContent));
    element.setAttribute('download', `Payslip_${payroll.id}_${payroll.name}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payroll Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage employee payroll and payslips</p>
        </div>
        <button onClick={handleExportReport} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export Report
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <PayrollStatCard
          title="Total Payroll"
          value={`$${(totalPayroll / 100000).toFixed(2)}K`}
          subtext="from Last Month"
          icon="💰"
          color="blue"
        />
        <PayrollStatCard
          title="Average Salary"
          value={`$${(averageSalary / 1000).toFixed(0)}K`}
          trend="↑ 5.3%"
          icon="📈"
          color="green"
        />
        <PayrollStatCard
          title="Total Employees"
          value={totalEmployees}
          icon="👥"
          color="purple"
        />
        <PayrollStatCard
          title="Processed"
          value={`${processed}/${totalEmployees}`}
          icon="✓"
          color="orange"
        />
      </div>

      {/* Payroll Table */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Client Management</h2>
        <PayrollTable
          payrollData={payrollData}
          onView={handleViewPayroll}
          onDownload={handleDownloadPayslip}
        />
      </div>

      {/* Detail Modal */}
      <PayrollDetailModal
        isOpen={showDetailModal}
        payroll={selectedPayroll}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedPayroll(null);
        }}
      />
    </div>
  );
}
