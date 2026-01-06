import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const IconDashboard = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h18v18H3V3z" /></svg>
);
const IconFile = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6" /></svg>
);
const IconTrending = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17l6-6 4 4 8-8" /></svg>
);
const IconTasks = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" /></svg>
);
const IconLogout = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" /></svg>
);

export default function Sidebar() {
  const location = useLocation();

  const items = [
    { to: '/', label: 'Dashboard', icon: <IconDashboard /> },
    { to: '/leave-approval', label: 'Leave Approval', icon: <IconFile /> },
    { to: '/performance-tracking', label: 'Performance Tracking', icon: <IconTrending /> },
    { to: '/tasks', label: 'Task & Projects', icon: <IconTasks /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10">
      <div className="p-6 flex items-center gap-2">
        <div className="bg-blue-600 text-white p-1 rounded">
          <span className="font-bold text-lg">HR</span>
        </div>
        <span className="font-bold text-blue-600 text-xl tracking-tight">HR SYSTEM</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {items.map((it) => (
          <Link
            key={it.to}
            to={it.to}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === it.to ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
          >
            {it.icon}
            <span className="font-medium text-sm">{it.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <Link to="/logout" className="flex items-center gap-3 text-slate-500 hover:text-red-500 transition-colors px-4 py-2 w-full">
          <LogOut size={18} />
          <span className="font-medium">Logout</span>
        </Link>
      </div>
    </aside>
  );
}
