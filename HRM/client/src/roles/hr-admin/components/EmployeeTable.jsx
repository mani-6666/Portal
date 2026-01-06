import React from 'react';
import { PencilSquareIcon, EyeIcon, TrashIcon } from '@heroicons/react/24/outline';

function StatusBadge({ status }){
  const map = {
    'Active': { bg: '#ECFDF5', color: '#10B981' },
    'On Leave': { bg: '#FFF7ED', color: '#F59E0B' },
    'Inactive': { bg: '#FEE2E2', color: '#EF4444' }
  };
  const s = map[status] || { bg: '#F3F4F6', color: '#6B7280' };
  return <div style={{ background: s.bg, color: s.color, padding: '6px 10px', borderRadius: 8, fontSize: 13, display: 'inline-block' }}>{status}</div>;
}

export default function EmployeeTable({ rows = [], onEdit, onView, onDelete }){
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 8px' }}>
        <thead>
          <tr style={{ textAlign: 'left', color: '#374151', backgroundColor: '#F0FDF4', fontWeight: 600 }}>
            <th style={{ padding: '12px 16px', width: 120 }}>Employee ID</th>
            <th style={{ padding: '12px 16px' }}>Name</th>
            <th style={{ padding: '12px 16px' }}>Role</th>
            <th style={{ padding: '12px 16px' }}>Department</th>
            <th style={{ padding: '12px 16px' }}>Status</th>
            <th style={{ padding: '12px 16px', textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id} style={{ background: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderRadius: 8 }}>
              <td style={{ padding: '14px 16px', verticalAlign: 'middle', fontWeight: 500 }}>{r.id}</td>
              <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>{r.name}</td>
              <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>{r.role}</td>
              <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>{r.department}</td>
              <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}><StatusBadge status={r.status} /></td>
              <td style={{ padding: '14px 16px', verticalAlign: 'middle', textAlign: 'center' }}>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center' }}>
                  <button 
                    onClick={() => onEdit && onEdit(r)}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }} 
                    title="Edit"
                  >
                    <PencilSquareIcon className="w-5 h-5 text-gray-600"/>
                  </button>
                  <button 
                    onClick={() => onView && onView(r)}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }} 
                    title="View"
                  >
                    <EyeIcon className="w-5 h-5 text-gray-600"/>
                  </button>
                  <button 
                    onClick={() => onDelete && onDelete(r)}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }} 
                    title="Delete"
                  >
                    <TrashIcon className="w-5 h-5 text-red-500"/>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
