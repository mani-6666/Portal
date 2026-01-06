import React, { useState } from 'react';

// --- IMPORT THE PAGES ---
import DashboardContent from './pages/Dashboard';
import LeaveApprovalContent from './pages/LeaveApproval';
import PerformanceTrackingContent from './pages/PerformanceTracking';
import TaskAndProjects from './pages/TaskAndProjects'; // <--- Correct Import Name

// --- ICONS ---
const Icons = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth={2} />
      <line x1="16" y1="2" x2="16" y2="6" strokeWidth={2} />
      <line x1="8" y1="2" x2="8" y2="6" strokeWidth={2} />
      <line x1="3" y1="10" x2="21" y2="10" strokeWidth={2} />
    </svg>
  ),
  Performance: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Task: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l2 2 4-4" />
    </svg>
  ),
  Logout: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  ),
  Bell: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Gear: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const getLinkClasses = (tabName) => {
    return `flex items-center gap-4 px-2 py-4 cursor-pointer text-sm font-medium transition-colors ${activeTab === tabName ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`;
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      {/* HEADER */}
      <header className="h-16 border-b border-gray-100 flex items-center justify-between px-6 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-[#2563eb] rounded-lg p-1">
            <span className="text-white font-bold text-sm px-1">HR</span>
          </div>
          <span className="font-bold text-lg text-[#2563eb] tracking-wide">HR SYSTEM</span>
        </div>
        <div className="flex items-center gap-5">
          <div className="w-10 h-5 bg-[#2563eb] rounded-full relative cursor-pointer flex items-center">
            <div className="w-3 h-3 bg-white rounded-full absolute right-1"></div>
          </div>
          <button className="relative text-gray-600 hover:text-gray-900">
            <Icons.Bell />
            <span className="absolute top-0 right-0.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>
          <button className="text-gray-600 hover:text-gray-900"><Icons.Gear /></button>
          <img src="https://i.pravatar.cc/150?img=5" alt="Profile" className="w-8 h-8 rounded-full object-cover border border-gray-200" />
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="flex flex-1">
        
        {/* SIDEBAR */}
        <aside className="w-64 bg-white border-r border-gray-100 flex flex-col py-8 px-6 h-[calc(100vh-64px)] sticky top-16">
          <nav className="space-y-2 flex-1">
            <button onClick={() => setActiveTab('dashboard')} className={getLinkClasses('dashboard')}>
              <Icons.Dashboard /> <span>Dashboard</span>
            </button>
            <button onClick={() => setActiveTab('leave')} className={getLinkClasses('leave')}>
              <Icons.Calendar /> <span>Leave Approval</span>
            </button>
            <button onClick={() => setActiveTab('performance')} className={getLinkClasses('performance')}>
              <Icons.Performance /> <span>Performance Tracking</span>
            </button>
            <button onClick={() => setActiveTab('projects')} className={getLinkClasses('projects')}>
              <Icons.Task /> <span>Task & Projects</span>
            </button>
          </nav>
          <div className="mt-auto">
            <button className="flex items-center gap-4 px-2 py-3 text-gray-700 hover:text-gray-900 text-sm font-medium">
              <Icons.Logout /> <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* CONTENT AREA */}
        <main className="flex-1 bg-white overflow-auto h-[calc(100vh-64px)]">
          {activeTab === 'dashboard' && <DashboardContent />}
          {activeTab === 'leave' && <LeaveApprovalContent />}
          {activeTab === 'performance' && <PerformanceTrackingContent />}
          {/* Use the correct component name here */}
          {activeTab === 'projects' && <TaskAndProjects />}
        </main>
      </div>
    </div>
  );
}