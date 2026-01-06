import React, { useState } from 'react';

const Icons = {
  Eye: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  Close: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  ChevronDown: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
};


const LeaveRequestModal = ({ request, onClose }) => {
  if (!request) return null;

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Approved': return 'bg-[#dcfce7] text-[#16a34a]';
      case 'Pending': return 'bg-[#fef9c3] text-[#ca8a04]';
      case 'Rejected': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden relative">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Leave Request Details</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <Icons.Close />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="font-medium text-gray-900">Request ID</div><div className="text-right text-gray-600">{request.id}</div>
            <div className="font-medium text-gray-900">Employee</div><div className="text-right text-gray-600">{request.name}</div>
            <div className="font-medium text-gray-900">Leave Type</div><div className="text-right text-gray-600">{request.type}</div>
            <div className="font-medium text-gray-900">Status</div>
            <div className="text-right"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(request.status)}`}>{request.status}</span></div>
            <div className="font-medium text-gray-900">Start Date</div><div className="text-right text-gray-600">{request.start}</div>
            <div className="font-medium text-gray-900">End Date</div><div className="text-right text-gray-600">{request.end}</div>
            <div className="font-medium text-gray-900">Total Days</div><div className="text-right text-gray-600">{request.days} days</div>
            <div className="font-medium text-gray-900">Applied Date</div><div className="text-right text-gray-600">{request.appliedDate}</div>
          </div>
          <div className="mt-6">
            <div className="font-medium text-gray-900 mb-2">Reason</div>
            <div className="bg-[#f0f9ff] p-3 rounded-lg text-sm text-gray-700 border border-blue-50">{request.reason}</div>
          </div>
        </div>
        <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3">
          {request.status === 'Pending' ? (
            <>
              <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700"><Icons.Close /> Reject</button>
              <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 bg-[#22c55e] text-white text-sm font-medium rounded-lg hover:bg-[#16a34a]"><Icons.Check /> Approve</button>
            </>
          ) : (
            <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-300">Close</button>
          )}
        </div>
      </div>
    </div>
  );
};


const LeaveApprovalContent = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [filter, setFilter] = useState('All Requests');
  const [selectedRequest, setSelectedRequest] = useState(null);

  const requests = [
    { id: 'LR001', name: 'John Doe', type: 'Vacation', start: '2024-12-15', end: '2024-12-20', days: 5, status: 'Pending', appliedDate: '2024-11-28', reason: 'Family Vacation' },
    { id: 'LR002', name: 'Jane Smith', type: 'Sick Leave', start: '2024-12-05', end: '2024-12-06', days: 2, status: 'Approved', appliedDate: '2024-12-01', reason: 'Medical appointment' },
    { id: 'LR003', name: 'Michael Johnson', type: 'Personal', start: '2024-12-10', end: '2024-12-12', days: 11, status: 'Pending', appliedDate: '2024-12-02', reason: 'Personal reasons' },
    { id: 'LR004', name: 'Emily Davis', type: 'Vacation', start: '2024-12-22', end: '2025-01-02', days: 3, status: 'Approved', appliedDate: '2024-12-10', reason: 'Holiday trip' },
    { id: 'LR005', name: 'Robert Brown', type: 'Maternity', start: '2024-11-15', end: '2025-02-15', days: 90, status: 'Pending', appliedDate: '2024-11-01', reason: 'Maternity Leave' },
  ];

  const filteredRequests = requests.filter(r => filter === 'All Requests' || r.status === filter);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Approved': return 'bg-[#dcfce7] text-[#16a34a]';
      case 'Pending': return 'bg-[#fef9c3] text-[#ca8a04]';
      case 'Rejected': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <LeaveRequestModal request={selectedRequest} onClose={() => setSelectedRequest(null)} />

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Leave Approval</h1>
        <p className="text-gray-500 mt-1">Review and manage team leave requests.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        
        
        <div className="p-5 pb-2 bg-white flex items-center gap-4">
          <div className="relative">
            <button onClick={() => setFilterOpen(!filterOpen)} className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              {filter} <Icons.ChevronDown />
            </button>
            {filterOpen && (
              <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10">
                {['All Requests', 'Pending', 'Approved', 'Rejected'].map(op => (
                  <button key={op} onClick={() => { setFilter(op); setFilterOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{op}</button>
                ))}
              </div>
            )}
          </div>
          <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">{filteredRequests.length} Requests</span>
        </div>

       
        <div className="p-5 pt-2 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            
      
            <thead className="bg-[#e0fcd9]"> 
              <tr>
                <th className="px-6 py-4 text-sm font-bold text-gray-700 rounded-l-lg">Request ID</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Employee</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Leave Type</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Start Date</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">End Date</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Days</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">Status</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700 text-center rounded-r-lg">Actions</th>
              </tr>
            </thead>

      
            <tbody className="bg-white">
              {filteredRequests.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap"><button onClick={() => setSelectedRequest(r)} className="text-sm font-medium text-gray-900 hover:text-blue-600">{r.id}</button></td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{r.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.start}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.end}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.days}</td>
                  <td className="px-6 py-4 whitespace-nowrap"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(r.status)}`}>{r.status}</span></td>
                  
               
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="grid grid-cols-3 gap-2 w-24 mx-auto place-items-center">
                      <button onClick={() => setSelectedRequest(r)} className="text-[#3b82f6] hover:text-blue-700"><Icons.Eye /></button>
                      
                      {r.status === 'Pending' ? (
                        <button className="text-[#22c55e] hover:text-green-700"><Icons.Check /></button>
                      ) : <div></div>}

                      {r.status === 'Pending' ? (
                        <button className="text-[#ef4444] hover:text-red-700"><Icons.Close /></button>
                      ) : <div></div>}
                    </div>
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

export default LeaveApprovalContent;