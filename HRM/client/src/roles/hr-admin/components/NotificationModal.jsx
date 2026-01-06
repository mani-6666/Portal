import React from 'react';

export default function NotificationModal({ isOpen, onClose }) {
  const notifications = [
    {
      id: 1,
      title: 'Leave Request Approved',
      message: 'John Doe\'s leave request has been approved',
      time: '2 hours ago',
      read: false,
      type: 'success'
    },
    {
      id: 2,
      title: 'New Employee Joined',
      message: 'Sarah Johnson joined the Engineering department',
      time: '4 hours ago',
      read: false,
      type: 'info'
    },
    {
      id: 3,
      title: 'Attendance Alert',
      message: 'Mike Chen has low attendance this month',
      time: '1 day ago',
      read: true,
      type: 'warning'
    },
    {
      id: 4,
      title: 'Performance Review Due',
      message: 'Performance reviews for Q4 are due by Dec 31',
      time: '2 days ago',
      read: true,
      type: 'info'
    },
    {
      id: 5,
      title: 'Payroll Processed',
      message: 'Monthly payroll for December has been processed',
      time: '3 days ago',
      read: true,
      type: 'success'
    }
  ];

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return '✓';
      case 'warning':
        return '⚠';
      case 'info':
      default:
        return 'ℹ';
    }
  };

  const getColor = (type) => {
    switch (type) {
      case 'success':
        return { bg: '#ECFDF5', text: '#10B981', border: '#D1FAE5' };
      case 'warning':
        return { bg: '#FFF7ED', text: '#F59E0B', border: '#FED7AA' };
      case 'info':
      default:
        return { bg: '#EFF6FF', text: '#3B82F6', border: '#BFDBFE' };
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-start justify-end z-50 p-4 pt-20">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-96 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Notifications List */}
        <div className="divide-y divide-gray-200">
          {notifications.map((notif) => {
            const color = getColor(notif.type);
            return (
              <div
                key={notif.id}
                className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${!notif.read ? 'bg-blue-50' : ''}`}
              >
                <div className="flex gap-3">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
                    style={{ background: color.bg, color: color.text }}
                  >
                    {getIcon(notif.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{notif.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                    <p className="text-xs text-gray-500 mt-2">{notif.time}</p>
                  </div>
                  {!notif.read && (
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-600 mt-1" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-3 text-center">
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700">
            View all notifications
          </button>
        </div>
      </div>
    </div>
  );
}
