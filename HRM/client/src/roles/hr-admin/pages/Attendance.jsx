import React, { useState } from 'react';

export default function Attendance() {
  const [checkedIn, setCheckedIn] = useState(true);
  const [checkInTime, setCheckInTime] = useState('09:00 AM');
  const [selectedMonth] = useState('December 2024');
  const [attendanceRecords] = useState([
    { date: '2024-12-02', checkIn: '09:00 AM', checkOut: '05:30 PM', totalHours: '8.5h', status: 'Present' },
    { date: '2024-12-01', checkIn: '09:19 AM', checkOut: '05:45 PM', totalHours: '8.5h', status: 'Present' },
    { date: '2024-11-30', checkIn: '09:05 AM', checkOut: '05:35 PM', totalHours: '8.5h', status: 'Present' },
    { date: '2024-11-29', checkIn: '09:00 AM', checkOut: '05:30 PM', totalHours: '8.5h', status: 'Present' },
    { date: '2024-11-28', checkIn: '10:00 AM', checkOut: '05:30 PM', totalHours: '8h', status: 'Late' },
    { date: '2024-11-27', checkIn: '-', checkOut: '-', totalHours: '-', status: 'Leave' },
    { date: '2024-11-26', checkIn: '09:00 AM', checkOut: '05:30 PM', totalHours: '8.5h', status: 'Present' },
  ]);

  const [stats] = useState({
    attendanceRate: 71,
    presentDays: 5,
    lateDays: 1,
    leaveDays: 1,
  });

  const handlePunchOut = () => {
    setCheckedIn(false);
  };

  const handlePunchIn = () => {
    const now = new Date();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
    const displayHours = now.getHours() > 12 ? now.getHours() - 12 : now.getHours();
    setCheckInTime(`${String(displayHours).padStart(2, '0')}:${minutes} ${ampm}`);
    setCheckedIn(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Attendance Management</h1>
        <p className="text-gray-600 mt-1">Track and manage employee attendance.</p>
      </div>

      {/* Check-in Status Card */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="flex flex-col items-center justify-center space-y-4">
          {/* Clock Icon */}
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          {/* Status Text */}
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900">
              {checkedIn ? 'You are checked in' : 'You are checked out'}
            </p>
            <p className="text-gray-600 text-sm mt-1">
              {checkedIn ? `Checked in at ${checkInTime}` : 'Not checked in'}
            </p>
          </div>

          {/* Punch Button */}
          {checkedIn ? (
            <button
              onClick={handlePunchOut}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg flex items-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Punch Out
            </button>
          ) : (
            <button
              onClick={handlePunchIn}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg flex items-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Punch In
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Attendance Rate */}
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <p className="text-gray-600 text-sm font-medium">Attendance Rate</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.attendanceRate}%</p>
        </div>

        {/* Present Days */}
        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <p className="text-gray-600 text-sm font-medium">Present Days</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.presentDays}</p>
        </div>

        {/* Late Days */}
        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
          <p className="text-gray-600 text-sm font-medium">Late Days</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.lateDays}</p>
        </div>

        {/* Leave Days */}
        <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
          <p className="text-gray-600 text-sm font-medium">Leave Days</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{stats.leaveDays}</p>
        </div>
      </div>

      {/* Monthly Attendance Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">Monthly Attendance</h2>
          <div className="flex items-center gap-2 text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm font-medium">{selectedMonth}</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-green-50 border-b border-gray-200">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Check In</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Check Out</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Total Hours</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900">{record.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{record.checkIn}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{record.checkOut}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{record.totalHours}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        record.status === 'Present'
                          ? 'bg-green-100 text-green-800'
                          : record.status === 'Late'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {record.status}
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
}
