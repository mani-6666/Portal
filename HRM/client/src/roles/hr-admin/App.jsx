import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import EmployeeManagement from "./pages/EmployeeManagement";
import DepartmentManagement from "./pages/DepartmentManagement";
import Payroll from "./pages/Payroll";
import Attendance from "./pages/Attendance";

export default function App() {
  const [page, setPage] = useState('dashboard');

  function renderPage() {
    switch (page) {
      case 'dashboard':
        return <Dashboard />;
      case 'employees':
        return <EmployeeManagement />;
      case 'departments':
        return <DepartmentManagement />;
      case 'attendance':
        return <Attendance />;
      case 'payroll':
        return <Payroll />;
      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar activePage={page} onNavigate={setPage} />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 bg-[#F3F4F6]">
          <div className="p-6">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
