import React from 'react';

export default function PayrollStatCard({ title, value, subtext, icon, trend, color = 'blue' }) {
  const iconColors = {
    blue: '#3B82F6',
    green: '#10B981',
    purple: '#8B5CF6',
    orange: '#F59E0B'
  };

  const bgColors = {
    blue: '#EFF6FF',
    green: '#ECFDF5',
    purple: '#F3E8FF',
    orange: '#FFF7ED'
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-2">{value}</h3>
          {subtext && <p className="text-gray-500 text-sm mt-2">{subtext}</p>}
        </div>
        <div
          className="flex items-center justify-center w-12 h-12 rounded-lg"
          style={{ background: bgColors[color] }}
        >
          <span style={{ color: iconColors[color], fontSize: '20px' }}>{icon}</span>
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
          <span>↑ {trend}</span>
        </div>
      )}
    </div>
  );
}
