import React from 'react';

// --- ICONS ---
const Icons = {
  Users: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>,
  Performance: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
};

const DashboardContent = () => {
  const teamMembers = [
    { name: 'John Doe', role: 'Software Engineer', img: 'https://i.pravatar.cc/150?img=11', status: 'Active' },
    { name: 'Jane Smith', role: 'Product Manager', img: 'https://i.pravatar.cc/150?img=5', status: 'Active' },
    { name: 'Michael Johnson', role: 'UX Designer', img: 'https://i.pravatar.cc/150?img=3', status: 'Active' },
    { name: 'Emily Davis', role: 'HR Manager', img: 'https://i.pravatar.cc/150?img=9', status: 'Active' },
    { name: 'Robert Brown', role: 'Senior Developer', img: 'https://i.pravatar.cc/150?img=13', status: 'Active' },
    { name: 'Sarah Wilson', role: 'Marketing Specialist', img: 'https://i.pravatar.cc/150?img=1', status: 'On Leave' }
  ];

  const recentTasks = [
    { title: 'Update user authentication flow', assignee: 'John Doe', date: '2024-12-10', status: 'In Progress', statusColor: 'bg-blue-100 text-blue-600', priority: 'High', priorityColor: 'bg-red-100 text-red-600' },
    { title: 'Design new dashboard mockups', assignee: 'Michael Johnson', date: '2024-12-15', status: 'To Do', statusColor: 'bg-gray-100 text-gray-600', priority: 'Medium', priorityColor: 'bg-yellow-100 text-yellow-600' },
    { title: 'Implement payment gateway', assignee: 'Robert Brown', date: '2024-12-08', status: 'In Progress', statusColor: 'bg-blue-100 text-blue-600', priority: 'High', priorityColor: 'bg-red-100 text-red-600' },
    { title: 'Write API documentation', assignee: 'David Martinez', date: '2024-12-20', status: 'To Do', statusColor: 'bg-gray-100 text-gray-600', priority: 'Low', priorityColor: 'bg-gray-100 text-gray-600' },
    { title: 'Conduct user research', assignee: 'Jane Smith', date: '2024-11-30', status: 'Done', statusColor: 'bg-green-100 text-green-600', priority: 'Medium', priorityColor: 'bg-yellow-100 text-yellow-600' }
  ];

  return (
    <div className="p-8 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Manager Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your team's performance and activities.</p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#8b5cf6] rounded-2xl p-6 text-white shadow-lg shadow-purple-100 relative overflow-hidden">
          <div className="flex justify-between items-start mb-4">
             <div className="text-sm font-medium opacity-90">Team Size</div>
             <div className="bg-white/20 p-2 rounded-lg"><Icons.Users /></div>
          </div>
          <div className="text-4xl font-bold mb-4">110</div>
          <div className="inline-block bg-white/20 rounded-md px-2 py-1">
            <span className="text-xs font-medium text-green-300">↑ 12%</span><span className="text-xs ml-1 opacity-90">From Last Month</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
           <div className="flex justify-between items-start mb-4">
             <div className="text-sm font-bold text-gray-800">Attendance Rate</div>
             <div className="bg-green-50 p-1.5 rounded-lg"><svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg></div>
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-4">83%</div>
          <div className="flex items-center gap-2"><span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-md font-bold">↑ 5%</span><span className="text-xs text-gray-400">From Last week</span></div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
           <div className="flex justify-between items-start mb-4">
             <div className="text-sm font-bold text-gray-800">Avg Performance</div>
             <div className="bg-green-50 p-1.5 rounded-lg"><Icons.Performance /></div>
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-4">83%</div>
          <div className="flex items-center gap-2"><span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-md font-bold">↑ 3%</span><span className="text-xs text-gray-400">From Last Quarter</span></div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
           <div className="flex justify-between items-start mb-4">
             <div className="text-sm font-bold text-gray-800">Pending Leaves</div>
             <div className="bg-green-50 p-1.5 rounded-lg"><svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-4">03</div>
          <div className="flex items-center gap-2"><span className="bg-red-100 text-red-500 text-xs px-2 py-0.5 rounded-md font-bold">2</span><span className="text-xs text-gray-400">New Requests</span></div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-gray-900 font-bold mb-6">Team Members</h2>
          <div className="space-y-6">
            {teamMembers.map((m, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <img src={m.img} alt={m.name} className="w-10 h-10 rounded-full object-cover" />
                  <div><div className="font-semibold text-gray-900 text-sm">{m.name}</div><div className="text-xs text-gray-500">{m.role}</div></div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${m.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'}`}>{m.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-gray-900 font-bold mb-6">Recent Task</h2>
          <div className="space-y-6">
            {recentTasks.map((t, i) => (
              <div key={i} className="flex flex-col gap-1 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-900 text-sm">{t.title}</h3>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${t.statusColor}`}>{t.status}</span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <div className="flex flex-col"><span className="text-xs text-gray-500">{t.assignee}</span><span className="text-xs text-gray-400">Due: {t.date}</span></div>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${t.priorityColor}`}>{t.priority}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
        <h2 className="text-gray-900 font-bold mb-6">Team Performance Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-xl p-6">
            <div className="text-gray-900 font-bold text-sm mb-3">Task Completed</div>
            <div className="text-3xl font-bold text-gray-900 mb-2">142</div>
            <div className="text-xs text-blue-500 font-medium">↑ 12% This Month</div>
          </div>
          <div className="border border-gray-200 rounded-xl p-6">
            <div className="text-gray-900 font-bold text-sm mb-3">Projects Delivered</div>
            <div className="text-3xl font-bold text-gray-900 mb-2">8</div>
            <div className="text-xs text-green-500 font-medium">On time delivery</div>
          </div>
          <div className="border border-gray-200 rounded-xl p-6">
            <div className="text-gray-900 font-bold text-sm mb-3">Team Efficiency</div>
            <div className="text-3xl font-bold text-gray-900 mb-2">92%</div>
            <div className="text-xs text-blue-500 font-medium">↑ 5% from last quarter</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;