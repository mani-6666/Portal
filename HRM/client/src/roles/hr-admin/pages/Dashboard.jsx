import React, { useState } from "react";
import StatCard from "../components/StatCard";
import AttendanceChart from "../components/AttendanceChart";
import JoinersBarChart from "../components/JoinersBarChart";
import useLocalData from '../hooks/useLocalData';
import DepartmentModal from '../components/DepartmentModal';
import EmployeeModal from '../components/EmployeeModal';

// Exact SVG icons from Figma
const UserPersonIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const BuildingIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const AttendanceUserIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const ClockIconCustom = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

export default function Dashboard() {
  // Use local data hook so dashboard is functional (add/edit departments & employees)
  const { data, addDepartment, addEmployee } = useLocalData();

  const [showDeptModal, setShowDeptModal] = useState(false);
  const [showEmpModal, setShowEmpModal] = useState(false);

  const totalEmployees = data.employees.length;
  const totalDepartments = data.departments.length;
  const pendingLeaves = data.leaves.filter(l => l.status === 'pending').length;
  const todayPresentPct = 70; // keep a stable display value matching the design

  const attendanceByMonth = [
    { month: 'Jan', present: 20, absent: 6 },
    { month: 'Feb', present: 48, absent: 12 },
    { month: 'Mar', present: 36, absent: 8 },
    { month: 'Apr', present: 42, absent: 9 },
    { month: 'May', present: 30, absent: 6 },
    { month: 'Jun', present: 50, absent: 5 },
    { month: 'Jul', present: 28, absent: 10 },
    { month: 'Aug', present: 80, absent: 6 },
    { month: 'Sep', present: 40, absent: 8 },
    { month: 'Oct', present: 34, absent: 7 },
    { month: 'Nov', present: 46, absent: 6 },
    { month: 'Dec', present: 55, absent: 4 }
  ];

  const joinersByMonth = [
    { month: 'Jan', joiners: 45, exits: 20 },
    { month: 'Feb', joiners: 80, exits: 35 },
    { month: 'Mar', joiners: 60, exits: 30 },
    { month: 'Apr', joiners: 70, exits: 28 },
    { month: 'May', joiners: 66, exits: 24 },
    { month: 'Jun', joiners: 90, exits: 30 },
    { month: 'Jul', joiners: 75, exits: 25 },
    { month: 'Aug', joiners: 60, exits: 20 },
    { month: 'Sep', joiners: 80, exits: 36 },
    { month: 'Oct', joiners: 70, exits: 30 },
    { month: 'Nov', joiners: 85, exits: 40 },
    { month: 'Dec', joiners: 65, exits: 35 }
  ];

  return (
    <div className="app-container px-6 py-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">HR Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's your overview.</p>
        </div>

        <div className="flex gap-3">
          <button onClick={() => setShowDeptModal(true)} className="px-3 py-2 rounded-md border border-gray-200 text-sm">Add Department</button>
          <button onClick={() => setShowEmpModal(true)} className="px-3 py-2 rounded-md bg-gradient-to-br from-[#6C5CE7] to-[#60A5FA] text-white text-sm">Add Employee</button>
        </div>
      </div>

      {/* Local modal state for quick add from dashboard */}
      <DepartmentModal
        isOpen={!!showDeptModal}
        department={null}
        managers={[...new Set(data.employees.map(e => e.name))].slice(0,6)}
        onClose={() => setShowDeptModal(false)}
        onSave={(formData) => {
          // budget stored as number
          const dept = { ...formData, budget: Number(formData.budget), employeeCount: 0 };
          addDepartment(dept);
          setShowDeptModal(false);
        }}
      />

      <EmployeeModal
        isOpen={!!showEmpModal}
        employee={null}
        onClose={() => setShowEmpModal(false)}
        onSave={(formData) => {
          const newEmp = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            role: formData.role,
            department: formData.department,
            salary: Number(formData.salary),
            status: 'Active',
            joinDate: new Date().toISOString().split('T')[0]
          };
          addEmployee(newEmp);
          setShowEmpModal(false);
        }}
      />

      {/* local state hooks (declared after return usage) */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
        <StatCard featured title="Total Employee" value={totalEmployees} subtitle="From Last Month" icon={<UserPersonIcon className="w-6 h-6 text-gray-800" />} percent="+12%" percentColor="#10B981" />
        <StatCard title="Total Departments" value={totalDepartments} subtitle="From Last Month" icon={<BuildingIcon className="w-6 h-6 text-teal-600" />} />
        <StatCard title="Today's Attendance" value={`${todayPresentPct}%`} subtitle="From Last Month" icon={<AttendanceUserIcon className="w-6 h-6 text-teal-600" />} percent="+2%" percentColor="#60A5FA" />
        <StatCard title="Pending Leaves" value={String(pendingLeaves).padStart(2,'0')} subtitle="New Requests" icon={<ClockIconCustom className="w-6 h-6 text-teal-600" />} percent="2" percentColor="#FFB6C1" />
      </div>

      <div className="mt-6">
        <AttendanceChart attendanceByMonth={attendanceByMonth} />
      </div>

      <div className="mt-6">
        <JoinersBarChart monthly={joinersByMonth} />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-lg font-semibold" style={{color:'#0F172A'}}>Recent Notifications</h4>
              <p className="text-sm text-gray-500">Your latest system notifications and alerts.</p>
            </div>
            <div className="text-sm text-gray-500">All</div>
          </div>

          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full mt-2 bg-indigo-500" />
              <div className="flex-1">
                <div className="text-sm font-medium">Leave request approved</div>
                <div className="text-xs text-gray-400">Your leave request for Dec 15-20 has been approved • 2 hours ago</div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full mt-2 bg-blue-500" />
              <div className="flex-1">
                <div className="text-sm font-medium">New task assigned</div>
                <div className="text-xs text-gray-400">You have been assigned to "Fix mobile responsiveness" • 5 hours ago</div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full mt-2 bg-gray-300" />
              <div className="flex-1">
                <div className="text-sm font-medium">Payslip generated</div>
                <div className="text-xs text-gray-400">Your November payslip is now available • 1 day ago</div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full mt-2 bg-gray-300" />
              <div className="flex-1">
                <div className="text-sm font-medium">Performance review scheduled</div>
                <div className="text-xs text-gray-400">Your Q4 performance review is scheduled for Dec 10 • 2 days ago</div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <div className="w-2.5 h-2.5 rounded-full mt-2 bg-gray-300" />
              <div className="flex-1">
                <div className="text-sm font-medium">Team meeting reminder</div>
                <div className="text-xs text-gray-400">Team standup meeting at 10:00 AM tomorrow • 3 days ago</div>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-lg font-semibold" style={{color:'#0F172A'}}>Recent Activities</h4>
              <p className="text-sm text-gray-500">Track latest actions across the organization.</p>
            </div>
            <div className="flex items-center gap-3">
              <select className="border rounded px-3 py-1 text-sm">
                <option>All</option>
                <option>Employee</option>
                <option>Leaves</option>
                <option>Payroll</option>
                <option>Department</option>
              </select>
            </div>
          </div>

          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <img src={`https://i.pravatar.cc/40?img=3`} className="w-9 h-9 rounded-full" alt="avatar" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">New employee onboarded</div>
                  <div className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Success</div>
                </div>
                <div className="text-xs text-gray-400">John Doe • 2 hours ago</div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <img src={`https://i.pravatar.cc/40?img=4`} className="w-9 h-9 rounded-full" alt="avatar" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Leave approved</div>
                  <div className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Info</div>
                </div>
                <div className="text-xs text-gray-400">Robert Brown • 4 hours ago</div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <img src={`https://i.pravatar.cc/40?img=5`} className="w-9 h-9 rounded-full" alt="avatar" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Department updated</div>
                  <div className="text-xs text-yellow-700 bg-yellow-50 px-2 py-0.5 rounded-full">Warning</div>
                </div>
                <div className="text-xs text-gray-400">Engineering • 1 day ago</div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <img src={`https://i.pravatar.cc/40?img=6`} className="w-9 h-9 rounded-full" alt="avatar" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Payroll processed</div>
                  <div className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Success</div>
                </div>
                <div className="text-xs text-gray-400">All employees • 2 days ago</div>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <img src={`https://i.pravatar.cc/40?img=7`} className="w-9 h-9 rounded-full" alt="avatar" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">System settings updated</div>
                  <div className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Info</div>
                </div>
                <div className="text-xs text-gray-400">Admin • 3 days ago</div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
