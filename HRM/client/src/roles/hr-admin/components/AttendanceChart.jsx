import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

export default function AttendanceChart({ attendanceByMonth = [] }) {
  const data = attendanceByMonth.length
    ? attendanceByMonth
    : [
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

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold" style={{ color: '#0F172A' }}>Attendance Overview</h3>
          <p className="text-sm text-gray-500">Monitor attendance consistency and identify patterns across months.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span style={{ width:10, height:10, background:'#8D5CF7', borderRadius:10, display:'inline-block' }}></span>
            <span className="text-sm text-gray-600">Present</span>
          </div>
          <div className="flex items-center gap-2">
            <span style={{ width:10, height:10, background:'#60A5FA', borderRadius:10, display:'inline-block' }}></span>
            <span className="text-sm text-gray-600">Absent</span>
          </div>
        </div>
      </div>

      <div style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="presentGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8D5CF7" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#8D5CF7" stopOpacity={0.2} />
              </linearGradient>
              <linearGradient id="absentGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity={0.2} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.04)" />
            <XAxis dataKey="month" tick={{ fill: '#6B7280' }} />
            <YAxis tick={{ fill: '#6B7280' }} />
            <Tooltip contentStyle={{ borderRadius: 8 }} />
            <Legend verticalAlign="top" align="right" />

            <Line type="monotone" dataKey="present" stroke="#8D5CF7" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="absent" stroke="#60A5FA" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
