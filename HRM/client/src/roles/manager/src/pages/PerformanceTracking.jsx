import React, { useState } from 'react';


const Icons = {
  TrendingUp: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Medal: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  ),
  ClipboardCheck: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  ),
  ChevronDown: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
};


const PerformanceTrackingContent = () => {
 
  const [trendOpen, setTrendOpen] = useState(false);
  const [trendFilter, setTrendFilter] = useState('Q1 2024');
  
  const [yearOpen, setYearOpen] = useState(false);
  const [yearFilter, setYearFilter] = useState('2024');

  const tableData = [
    { name: 'John Doe', q1: '85%', q2: '88%', q3: '90%', q4: '92%', avg: '88.75%', projects: 12, tasks: 156, status: 'Good' },
    { name: 'Jane Smith', q1: '78%', q2: '82%', q3: '85%', q4: '79%', avg: '83%', projects: 8, tasks: 98, status: 'Good' },
    { name: 'Michael Johnson', q1: '92%', q2: '94%', q3: '93%', q4: '95%', avg: '93.5%', projects: 15, tasks: 187, status: 'Excellent' },
    { name: 'Emily Davis', q1: '88%', q2: '87%', q3: '89%', q4: '91%', avg: '88.75%', projects: 10, tasks: 142, status: 'Good' },
    { name: 'Robert Brown', q1: '83%', q2: '85%', q3: '88%', q4: '93%', avg: '89%', projects: 11, tasks: 110, status: 'Excellent' },
  ];

  return (
    <div className="p-8 animate-in fade-in duration-500 max-w-7xl mx-auto space-y-8">
      
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Performance Tracking</h1>
        <p className="text-gray-500 mt-1">Monitor and analyze team performance metrics.</p>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="text-sm font-bold text-gray-900">Average Score</div>
            <div className="bg-[#dcfce7] p-2 rounded-full text-[#16a34a]">
              <Icons.TrendingUp />
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-gray-900">88.5%</div>
            <div className="mt-2 inline-flex items-center gap-1 bg-[#3b82f6] bg-opacity-10 px-2 py-1 rounded-md">
              <span className="text-xs font-bold text-[#3b82f6]">↑ 4%</span>
              <span className="text-xs text-gray-500">From Last quarter</span>
            </div>
          </div>
        </div>

      
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="text-sm font-bold text-gray-900">Top Performer</div>
            <div className="bg-[#effef5] p-2 rounded-full text-[#16a34a]">
              <Icons.Medal />
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-900">Robert Brown</div>
          </div>
        </div>

      
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <div className="text-sm font-bold text-gray-900">Total Projects</div>
            <div className="bg-[#effef5] p-2 rounded-full text-[#16a34a]">
              <Icons.ClipboardCheck />
            </div>
          </div>
          <div className="text-4xl font-bold text-gray-900">45</div>
        </div>
      </div>

   
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
     
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm h-80 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900">Performance Trend</h3>
            
            
            <div className="relative">
              <button 
                onClick={() => setTrendOpen(!trendOpen)}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg px-3 py-1.5 bg-white hover:bg-gray-50"
              >
                {trendFilter} <Icons.ChevronDown />
              </button>
              {trendOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-100 rounded-lg shadow-xl z-20 py-1">
                  {['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Full Year 2024'].map((opt) => (
                    <button 
                      key={opt}
                      onClick={() => { setTrendFilter(opt); setTrendOpen(false); }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          

          </div>
          <div className="flex-1 relative flex items-end pb-6 px-4">
             <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-gray-400 h-full">
               <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
             </div>
             <div className="w-full h-full ml-8 relative border-l border-b border-gray-100">
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                  <path 
                    d="M0,120 C40,140 80,180 130,100 S200,50 250,80 S350,140 400,60" 
                    fill="none" 
                    stroke="#4f46e5" 
                    strokeWidth="3" 
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx="250" cy="80" r="5" fill="white" stroke="#4f46e5" strokeWidth="3" />
                </svg>
                <div className="absolute -bottom-6 left-0 w-full flex justify-between text-xs text-gray-400">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span>
                </div>
             </div>
          </div>
        </div>

    
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm h-80 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900">Quarterly Performance</h3>
           
            <div className="relative">
              <button 
                onClick={() => setYearOpen(!yearOpen)}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg px-3 py-1.5 bg-white hover:bg-gray-50"
              >
                {yearFilter} <Icons.ChevronDown />
              </button>
              {yearOpen && (
                <div className="absolute top-full right-0 mt-2 w-32 bg-white border border-gray-100 rounded-lg shadow-xl z-20 py-1">
                  {['2024', '2023', '2022', '2021'].map((opt) => (
                    <button 
                      key={opt}
                      onClick={() => { setYearFilter(opt); setYearOpen(false); }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* ------------------------- */}

          </div>
          <div className="flex-1 relative flex items-end pb-6 px-4">
             <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-gray-400 h-full">
               <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
             </div>
             <div className="w-full h-full ml-8 flex justify-between items-end gap-6 border-b border-gray-100 pb-1">
                <div className="w-16 bg-[#3b82f6] rounded-t-md hover:opacity-90 transition-opacity" style={{ height: '80%' }}></div>
                <div className="w-16 bg-[#3b82f6] rounded-t-md hover:opacity-90 transition-opacity" style={{ height: '80%' }}></div>
                <div className="w-16 bg-[#3b82f6] rounded-t-md hover:opacity-90 transition-opacity" style={{ height: '80%' }}></div>
                <div className="w-16 bg-[#3b82f6] rounded-t-md hover:opacity-90 transition-opacity" style={{ height: '82%' }}></div>
             </div>
             <div className="absolute -bottom-6 left-8 right-0 flex justify-between text-xs text-gray-400 px-4">
                  <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span>
             </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-900 mb-6">Salary Overview - November 2024</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#effef5] rounded-lg">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase rounded-l-lg">Employee</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase text-center">Q1</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase text-center">Q2</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase text-center">Q3</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase text-center">Q4</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase">Avg Score</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase">Projects</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase">Tasks</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-600 uppercase rounded-r-lg text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {tableData.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{row.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 text-center">{row.q1}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 text-center">{row.q2}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 text-center">{row.q3}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 text-center">{row.q4}</td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-900">{row.avg}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{row.projects}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{row.tasks}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`px-3 py-1 rounded-md text-xs font-bold ${
                      row.status === 'Excellent' ? 'bg-[#dcfce7] text-[#16a34a]' : 'bg-[#dbeafe] text-[#2563eb]'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default PerformanceTrackingContent;