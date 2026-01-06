import React from 'react';


const Icons = {
  ClipboardList: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  ),
  Refresh: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  CheckCircle: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Edit: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  ),
  Trash: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  )
};

const TaskAndProjects = () => {
  const tasks = {
    done: [
      { id: 1, title: 'Conduct user research', cat: 'Product Discovery', priority: 'Medium', assignee: 'Jane Smith', date: '2024-11-30', progress: 100 },
      { id: 2, title: 'Conduct user research', cat: 'Product Discovery', priority: 'Medium', assignee: 'Jane Smith', date: '2024-11-30', progress: 100 },
      { id: 3, title: 'Conduct user research', cat: 'Product Discovery', priority: 'Medium', assignee: 'Jane Smith', date: '2024-11-30', progress: 100 },
    ],
    inProgress: [
      { id: 4, title: 'Update user authentication flow', cat: 'Platform Upgrade', priority: 'High', assignee: 'John Doe', date: '2024-12-10', progress: 60 },
      { id: 5, title: 'Implement payment gateway', cat: 'E-commerce Module', priority: 'High', assignee: 'Robert Brown', date: '2024-12-08', progress: 75 },
      { id: 6, title: 'Implement payment gateway', cat: 'E-commerce Module', priority: 'High', assignee: 'Robert Brown', date: '2024-12-08', progress: 75 },
    ],
    toDo: [
      { id: 7, title: 'Design new dashboard mockups', cat: 'UI Redesign', priority: 'Medium', assignee: 'Michael Johnson', date: '2024-12-15' },
      { id: 8, title: 'Write API documentation', cat: 'Platform Upgrade', priority: 'Low', assignee: 'David Martinez', date: '2024-12-20' },
      { id: 9, title: 'Fix mobile responsiveness', cat: 'Bug Fixes', priority: 'High', assignee: 'John Doe', date: '2024-12-12' },
    ]
  };

  const getPriorityClasses = (p) => {
    if (p === 'High') return 'bg-red-100 text-red-600';
    if (p === 'Medium') return 'bg-yellow-100 text-yellow-600';
    return 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="p-8 animate-in fade-in duration-500 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Task & Project Management</h1>
        <p className="text-gray-500 mt-1">Manage and track team tasks and projects.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
          <div><div className="text-sm font-bold text-gray-700 mb-2">To Do</div><div className="text-3xl font-bold text-gray-900">03</div></div>
          <div className="bg-[#effef5] p-3 rounded-full text-[#16a34a]"><Icons.ClipboardList /></div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
          <div><div className="text-sm font-bold text-gray-700 mb-2">In Progress</div><div className="text-3xl font-bold text-gray-900">02</div></div>
          <div className="bg-[#effef5] p-3 rounded-full text-[#16a34a]"><Icons.Refresh /></div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
          <div><div className="text-sm font-bold text-gray-700 mb-2">Completed</div><div className="text-3xl font-bold text-gray-900">01</div></div>
          <div className="bg-[#effef5] p-3 rounded-full text-[#16a34a]"><Icons.CheckCircle /></div>
        </div>
      </div>

     
      <div>
        <h3 className="text-gray-900 font-bold mb-4">Done</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tasks.done.map(task => (
            <div key={task.id} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-gray-900 text-sm leading-tight max-w-[80%]">{task.title}</h4>
                <div className="flex gap-2 text-gray-400"><button className="hover:text-gray-600"><Icons.Edit /></button><button className="text-red-400 hover:text-red-600"><Icons.Trash /></button></div>
              </div>
              <div className="text-xs text-gray-500 mb-3">{task.cat}</div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded ${getPriorityClasses(task.priority)}`}>{task.priority}</span>
              <div className="flex justify-between items-center mt-4 text-xs text-gray-500"><span>{task.assignee}</span><span>{task.date}</span></div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 mt-3"><div className="bg-[#22c55e] h-1.5 rounded-full" style={{ width: '100%' }}></div></div>
            
              <div className="text-xs text-gray-400 mt-1 text-left">100%</div>
            </div>
          ))}
        </div>
      </div>

    
      <div>
        <h3 className="text-gray-900 font-bold mb-4">In Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tasks.inProgress.map(task => (
            <div key={task.id} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-gray-900 text-sm leading-tight max-w-[80%]">{task.title}</h4>
                <div className="flex gap-2 text-gray-400"><button className="hover:text-gray-600"><Icons.Edit /></button><button className="text-red-400 hover:text-red-600"><Icons.Trash /></button></div>
              </div>
              <div className="text-xs text-gray-500 mb-3">{task.cat}</div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded ${getPriorityClasses(task.priority)}`}>{task.priority}</span>
              <div className="flex justify-between items-center mt-4 text-xs text-gray-500"><span>{task.assignee}</span><span>{task.date}</span></div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 mt-3"><div className="bg-[#3b82f6] h-1.5 rounded-full" style={{ width: `${task.progress}%` }}></div></div>
            
              <div className="text-xs text-gray-400 mt-1 text-left">{task.progress}%</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-gray-900 font-bold mb-4">To Do</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tasks.toDo.map(task => (
            <div key={task.id} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-gray-900 text-sm leading-tight max-w-[80%]">{task.title}</h4>
                <div className="flex gap-2 text-gray-400"><button className="hover:text-gray-600"><Icons.Edit /></button><button className="text-red-400 hover:text-red-600"><Icons.Trash /></button></div>
              </div>
              <div className="text-xs text-gray-500 mb-3">{task.cat}</div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded ${getPriorityClasses(task.priority)}`}>{task.priority}</span>
              <div className="flex justify-between items-center mt-4 text-xs text-gray-500"><span>{task.assignee}</span><span>{task.date}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskAndProjects;