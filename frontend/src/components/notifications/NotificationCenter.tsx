import React, { useState } from 'react';
import { 
  Bell, 
  X, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  FileText,
  Users,
  Target,
  MessageSquare,
  Eye,
  Trash2
} from 'lucide-react';
import type { Notification } from '../../types/firmManagement';

interface NotificationCenterProps {
  userId: string;
  onClose: () => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ userId, onClose }) => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'NOTIF-001',
      type: 'assignment',
      title: 'New Project Assigned',
      message: 'You have been assigned to "ABC Corp Q1 2026 Audit". Please review and accept the project.',
      recipientId: userId,
      senderId: 'MGR-001',
      createdAt: new Date('2025-12-23T10:30:00'),
      read: false,
      actionRequired: true,
      actionUrl: '/projects/pending',
      priority: 'high',
      relatedEntityId: 'PA-001',
      relatedEntityType: 'project'
    },
    {
      id: 'NOTIF-002',
      type: 'review',
      title: 'Work Submitted for Review',
      message: 'Sarah Johnson submitted "Cash Testing" task for your review. Quality score: 4.5/5',
      recipientId: userId,
      senderId: 'TEAM-001',
      createdAt: new Date('2025-12-23T09:15:00'),
      read: false,
      actionRequired: true,
      actionUrl: '/workflow/review',
      priority: 'medium',
      relatedEntityId: 'TASK-001',
      relatedEntityType: 'task'
    },
    {
      id: 'NOTIF-003',
      type: 'approval',
      title: 'New Team Member Request',
      message: 'Manager has requested approval for new team member: Michael Chen (Junior Auditor)',
      recipientId: userId,
      senderId: 'MGR-002',
      createdAt: new Date('2025-12-22T16:45:00'),
      read: true,
      actionRequired: true,
      actionUrl: '/team/approvals',
      priority: 'medium',
      relatedEntityId: 'REQ-002',
      relatedEntityType: 'member-request'
    },
    {
      id: 'NOTIF-004',
      type: 'deadline',
      title: 'Task Deadline Approaching',
      message: 'Task "Inventory Count" is due in 2 days. Current progress: 60%',
      recipientId: userId,
      createdAt: new Date('2025-12-23T08:00:00'),
      read: true,
      actionRequired: false,
      priority: 'high',
      relatedEntityId: 'TASK-002',
      relatedEntityType: 'task'
    },
    {
      id: 'NOTIF-005',
      type: 'approval',
      title: 'Project Approved',
      message: 'Your work on "ABC Corp Q4 Audit" has been approved by Partner. Excellent work!',
      recipientId: userId,
      senderId: 'PARTNER-001',
      createdAt: new Date('2025-12-22T14:20:00'),
      read: true,
      actionRequired: false,
      priority: 'low',
      relatedEntityId: 'PROJECT-001',
      relatedEntityType: 'project'
    },
    {
      id: 'NOTIF-006',
      type: 'deadline',
      title: 'Overdue Task',
      message: 'Task "Receivables Analysis" is overdue by 1 day. Please update status or request extension.',
      recipientId: userId,
      createdAt: new Date('2025-12-23T07:00:00'),
      read: false,
      actionRequired: true,
      priority: 'urgent',
      relatedEntityId: 'TASK-003',
      relatedEntityType: 'task'
    }
  ]);

  const [filter, setFilter] = useState<'all' | 'unread' | 'action-required'>('all');

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === notificationId ? { ...n, read: true, readAt: new Date() } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true, readAt: new Date() })));
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'assignment': return <Target className="text-blue-600" size={20} />;
      case 'review': return <Eye className="text-purple-600" size={20} />;
      case 'approval': return <CheckCircle className="text-green-600" size={20} />;
      case 'deadline': return <Clock className="text-orange-600" size={20} />;
      case 'system': return <Bell className="text-gray-600" size={20} />;
      default: return <Bell className="text-gray-600" size={20} />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'border-l-4 border-red-500 bg-red-50';
      case 'high': return 'border-l-4 border-orange-500 bg-orange-50';
      case 'medium': return 'border-l-4 border-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-4 border-blue-500 bg-blue-50';
      default: return 'border-l-4 border-gray-300 bg-white';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'action-required') return n.actionRequired;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const actionRequiredCount = notifications.filter(n => n.actionRequired && !n.read).length;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Bell size={28} />
              <div>
                <h2 className="text-2xl font-bold">Notifications</h2>
                <p className="text-indigo-100 text-sm">Stay updated with all activities</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2"
            >
              <X size={24} />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-3">
              <p className="text-xs text-indigo-100">Total</p>
              <p className="text-2xl font-bold">{notifications.length}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3">
              <p className="text-xs text-indigo-100">Unread</p>
              <p className="text-2xl font-bold">{unreadCount}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3">
              <p className="text-xs text-indigo-100">Action Needed</p>
              <p className="text-2xl font-bold">{actionRequiredCount}</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 p-4 border-b bg-gray-50">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'unread' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setFilter('action-required')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'action-required' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Action Required ({actionRequiredCount})
          </button>
          <div className="flex-1"></div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="px-4 py-2 text-sm text-indigo-600 hover:bg-indigo-50 rounded-lg"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          {filteredNotifications.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <Bell size={48} className="mx-auto mb-4 opacity-30" />
              <p className="text-lg">No notifications</p>
              <p className="text-sm mt-2">You're all caught up!</p>
            </div>
          ) : (
            <div className="divide-y">
              {filteredNotifications.map((notification) => (
                <div 
                  key={notification.id}
                  className={`p-4 transition-colors ${
                    !notification.read ? getPriorityColor(notification.priority) : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className="mt-1">
                      {getIcon(notification.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                          {notification.title}
                          {!notification.read && <span className="ml-2 w-2 h-2 bg-blue-600 rounded-full inline-block"></span>}
                        </h3>
                        <span className="text-xs text-gray-500 whitespace-nowrap">
                          {new Date(notification.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{notification.message}</p>

                      {/* Meta Info */}
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                        <span>{new Date(notification.createdAt).toLocaleDateString()}</span>
                        {notification.priority === 'urgent' && (
                          <span className="flex items-center gap-1 text-red-600 font-semibold">
                            <AlertCircle size={12} />
                            URGENT
                          </span>
                        )}
                        {notification.actionRequired && (
                          <span className="flex items-center gap-1 text-orange-600 font-semibold">
                            <CheckCircle size={12} />
                            Action Required
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        {notification.actionUrl && !notification.read && (
                          <button
                            onClick={() => {
                              markAsRead(notification.id);
                              // Navigate to action URL
                              console.log('Navigate to:', notification.actionUrl);
                            }}
                            className="px-3 py-1 bg-indigo-600 text-white text-xs rounded hover:bg-indigo-700"
                          >
                            View & Act
                          </button>
                        )}
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300"
                          >
                            Mark as read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="px-3 py-1 text-gray-500 text-xs rounded hover:bg-gray-100 flex items-center gap-1"
                        >
                          <Trash2 size={12} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;
