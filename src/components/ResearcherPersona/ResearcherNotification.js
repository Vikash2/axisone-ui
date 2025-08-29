import React, { useState } from 'react';
import {
  Bell,
  MessageSquare,
  Users,
  CheckCircle,
  Clock,
  FileText,
  AlertCircle,
  X,
  Check,
  Mail,
  Activity,
  Award,
  Calendar,
  Filter,
  Trash2,
  MailOpen
} from 'lucide-react';

function ResearcherNotification() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New comment on your project',
      message: 'Dr. Sarah Chen commented on Neural Network Analysis',
      time: '2 hours ago',
      read: false,
      type: 'comment',
      priority: 'normal'
    },
    {
      id: 2,
      title: 'Analysis completed',
      message: 'Genomic sequencing results are ready for download',
      time: '4 hours ago',
      read: false,
      type: 'completion',
      priority: 'high'
    },
    {
      id: 3,
      title: 'Team member added',
      message: 'Dr. Emily Watson joined your research team',
      time: '1 day ago',
      read: true,
      type: 'team',
      priority: 'normal'
    },
    {
      id: 4,
      title: 'Lab response received',
      message: 'MIT Proteomics Core accepted your collaboration request',
      time: '2 days ago',
      read: false,
      type: 'response',
      priority: 'high'
    },
    {
      id: 5,
      title: 'Project milestone achieved',
      message: 'Protein Analysis Study reached 75% completion',
      time: '3 days ago',
      read: true,
      type: 'milestone',
      priority: 'normal'
    },
    {
      id: 6,
      title: 'Data backup completed',
      message: 'Your research data has been successfully backed up',
      time: '1 week ago',
      read: true,
      type: 'system',
      priority: 'low'
    },
    {
      id: 7,
      title: 'Meeting reminder',
      message: 'Team sync meeting scheduled for tomorrow at 2 PM',
      time: '1 week ago',
      read: false,
      type: 'reminder',
      priority: 'normal'
    },
    {
      id: 8,
      title: 'Publication approved',
      message: 'Your research paper has been accepted for publication',
      time: '2 weeks ago',
      read: true,
      type: 'achievement',
      priority: 'high'
    }
  ]);

  const [filterType, setFilterType] = useState('all'); // 'all', 'unread', 'read'
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter notifications based on selected filter
  const filteredNotifications = notifications.filter(notification => {
    if (filterType === 'unread') return !notification.read;
    if (filterType === 'read') return notification.read;
    return true; // 'all'
  });

  // Pagination
  const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentNotifications = filteredNotifications.slice(startIndex, endIndex);

  // Reset to first page when filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filterType]);

  // Mark notification as read/unread
  const toggleNotificationRead = (id) => {
    setNotifications(prev => prev.map(notification =>
      notification.id === id
        ? { ...notification, read: !notification.read }
        : notification
    ));
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Delete single notification
  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  // Get notification icon based on type
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'comment':
        return <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'completion':
        return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
      case 'team':
        return <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      case 'response':
        return <Mail className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 'milestone':
        return <Award className="w-5 h-5 text-orange-600 dark:text-orange-400" />;
      case 'system':
        return <Activity className="w-5 h-5 text-gray-600 dark:text-gray-400" />;
      case 'reminder':
        return <Calendar className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
      case 'achievement':
        return <Award className="w-5 h-5 text-pink-600 dark:text-pink-400" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />;
    }
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'normal':
        return 'border-l-blue-500';
      case 'low':
        return 'border-l-gray-400';
      default:
        return 'border-l-blue-500';
    }
  };

  // Statistics
  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => !n.read).length,
    read: notifications.filter(n => n.read).length,
    today: notifications.filter(n => n.time.includes('hour') || n.time.includes('minute')).length
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400">Stay updated with your research activities and team communications</p>
        </div>

        {/* Stats Cards */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-700">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Notification Overview</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Your notification summary and statistics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 dark:from-blue-500/30 dark:to-indigo-500/30 rounded-xl flex items-center justify-center shadow-inner">
                  <Bell className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{stats.total}</h3>
              <div className="flex items-center justify-between mt-auto">
                <p className="text-slate-600 dark:text-slate-300 font-medium text-sm">Total Notifications</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">All time</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-amber-500/20 dark:from-orange-500/30 dark:to-amber-500/30 rounded-xl flex items-center justify-center shadow-inner">
                  <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{stats.unread}</h3>
              <div className="flex items-center justify-between mt-auto">
                <p className="text-slate-600 dark:text-slate-300 font-medium text-sm">Unread</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Need attention</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-teal-500/20 dark:from-green-500/30 dark:to-teal-500/30 rounded-xl flex items-center justify-center shadow-inner">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{stats.read}</h3>
              <div className="flex items-center justify-between mt-auto">
                <p className="text-slate-600 dark:text-slate-300 font-medium text-sm">Read</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Completed</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:translate-y-[-2px] group h-[180px] flex flex-col">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 dark:from-purple-500/30 dark:to-indigo-500/30 rounded-xl flex items-center justify-center shadow-inner">
                  <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-4 mb-1 font-sans tracking-tight">{stats.today}</h3>
              <div className="flex items-center justify-between mt-auto">
                <p className="text-slate-600 dark:text-slate-300 font-medium text-sm">Today</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Recent</p>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 rounded-3xl p-8 shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08),0_8px_25px_-8px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.3),0_8px_25px_-8px_rgba(0,0,0,0.2)] hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.12),0_12px_35px_-8px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_32px_80px_-12px_rgba(0,0,0,0.4),0_12px_35px_-8px_rgba(0,0,0,0.25)] transition-all duration-700">
          {/* Controls */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">All Notifications</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredNotifications.length)} of {filteredNotifications.length} notifications
                {filteredNotifications.length !== notifications.length && (
                  <span className="text-slate-400"> (filtered from {notifications.length})</span>
                )}
              </p>
            </div>

            <div className="flex items-center space-x-4">
              {/* Filter Dropdown */}
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-slate-500" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white"
                >
                  <option value="all">All Notifications</option>
                  <option value="unread">Unread Only</option>
                  <option value="read">Read Only</option>
                </select>
              </div>

              {/* Action Buttons */}
              <button
                onClick={markAllAsRead}
                disabled={stats.unread === 0}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
              >
                <MailOpen className="w-4 h-4" />
                <span>Mark All Read</span>
              </button>

              <button
                onClick={clearAllNotifications}
                disabled={notifications.length === 0}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="space-y-4">
            {currentNotifications.length > 0 ? (
              currentNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`bg-white dark:bg-slate-800/50 border-l-4 ${getPriorityColor(notification.priority)} rounded-xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${
                    !notification.read ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      {/* Icon */}
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg">
                        {getNotificationIcon(notification.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className={`font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${
                            !notification.read ? 'font-bold' : ''
                          }`}>
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          )}
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{notification.time}</span>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            notification.priority === 'high' 
                              ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                              : notification.priority === 'low'
                              ? 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400'
                              : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                          }`}>
                            {notification.priority}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => toggleNotificationRead(notification.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          notification.read
                            ? 'text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30'
                            : 'text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30'
                        }`}
                        title={notification.read ? 'Mark as unread' : 'Mark as read'}
                      >
                        {notification.read ? (
                          <Mail className="w-4 h-4" />
                        ) : (
                          <Check className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                        title="Delete notification"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Bell className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Notifications Found</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {filterType === 'unread' 
                    ? "You're all caught up! No unread notifications."
                    : filterType === 'read'
                    ? "No read notifications to display."
                    : "You don't have any notifications yet."}
                </p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center mt-8">
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-4 h-4 rotate-180" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
                
                <div className="flex space-x-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResearcherNotification;
