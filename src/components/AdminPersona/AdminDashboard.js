import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Calendar,
  ChevronRight,
  ChevronDown,
  Clock,
  CreditCard,
  FileText,
  Filter,
  Grid,
  List,
  MapPin,
  Search,
  Users,
  Activity,
  TrendingUp,
  CheckCircle,
  DollarSign,
  Sliders,
  Settings,
  Shield,
  Home,
  Moon,
  Sun,
  Bell,
  User,
  LogOut,
  Globe,
  Server,
  Zap,
  Eye,
  AlertTriangle,
  UserPlus,
  TrendingDown,
  Star,
  BarChart
} from 'lucide-react';
import DarkModeToggle from '../DarkModeToggle';

function AdminDashboard({ darkMode, setDarkMode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Dashboard');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const notificationRef = useRef(null);
  const userDropdownRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Platform Overview Metrics
  const platformMetrics = [
    {
      title: 'Total Users',
      value: '12,847',
      icon: Users,
      color: 'blue',
      trend: { value: '+8.2%', isPositive: true },
      subtitle: 'Active researchers'
    },
    {
      title: 'Laboratory Partners',
      value: '1,247',
      icon: Activity,
      color: 'green',
      trend: { value: '+12.5%', isPositive: true },
      subtitle: 'Verified labs'
    },
    {
      title: 'Platform Revenue',
      value: '$2.4M',
      icon: DollarSign,
      color: 'purple',
      trend: { value: '+18.7%', isPositive: true },
      subtitle: 'This quarter'
    },
    {
      title: 'Global Reach',
      value: '89',
      icon: Globe,
      color: 'orange',
      trend: { value: '+5', isPositive: true },
      subtitle: 'Countries served'
    }
  ];

  // System Status Metrics
  const systemStatus = [
    {
      title: 'System Health',
      value: '99.9%',
      subtitle: 'Uptime operational',
      color: 'green',
      icon: CheckCircle
    },
    {
      title: 'Active Sessions',
      value: '3,247',
      subtitle: 'Current live sessions',
      color: 'blue',
      icon: Zap
    },
    {
      title: 'API Performance',
      value: '127ms',
      subtitle: 'Average response time',
      color: 'purple',
      icon: BarChart3
    }
  ];

  // Platform Analytics Metrics
  const analyticsMetrics = [
    {
      title: 'User Growth',
      value: '+18.5%',
      subtitle: 'This month',
      color: 'blue',
      icon: TrendingUp
    },
    {
      title: 'Revenue',
      value: '$2.4M',
      subtitle: 'This quarter',
      color: 'green',
      icon: DollarSign
    },
    {
      title: 'Engagement',
      value: '87.3%',
      subtitle: 'Daily active users',
      color: 'purple',
      icon: Activity
    },
    {
      title: 'Satisfaction',
      value: '4.8/5',
      subtitle: 'User rating',
      color: 'orange',
      icon: Star
    }
  ];

  // Recent Platform Activity
  const recentActivity = [
    {
      id: 1,
      type: 'user',
      title: 'New User Registration',
      description: 'Dr. Sarah Chen joined the platform from Stanford University',
      timestamp: '2 hours ago',
      user: { name: 'Dr. Sarah Chen', avatar: 'SC' }
    },
    {
      id: 2,
      type: 'lab',
      title: 'Laboratory Verification',
      description: 'MIT Proteomics Core has been verified and added to the network',
      timestamp: '4 hours ago',
      user: { name: 'System', avatar: 'SY' }
    },
    {
      id: 3,
      type: 'security',
      title: 'Security Alert Resolved',
      description: 'Unusual login activity detected and resolved for user account',
      timestamp: '6 hours ago',
      user: { name: 'Security Team', avatar: 'ST' }
    },
    {
      id: 4,
      type: 'payment',
      title: 'Payment Processed',
      description: 'Monthly subscription payment received from Harvard Medical',
      timestamp: '1 day ago',
      user: { name: 'Billing System', avatar: 'BS' }
    },
    {
      id: 5,
      type: 'compliance',
      title: 'Compliance Check',
      description: 'Quarterly security audit completed successfully',
      timestamp: '2 days ago',
      user: { name: 'Compliance Team', avatar: 'CT' }
    }
  ];

  // Mock notifications
  const notifications = [
    { id: 1, title: 'System maintenance scheduled', time: '5 min ago', type: 'warning' },
    { id: 2, title: 'New security update available', time: '1 hour ago', type: 'info' },
    { id: 3, title: 'User verification required', time: '2 hours ago', type: 'alert' }
  ];

  // Sidebar navigation items
  const sidebarItems = [
    { name: 'Dashboard', icon: BarChart3, active: true },
    { name: 'Admin Panel', icon: Settings, active: false },
    { name: 'Security & Compliance', icon: Shield, active: false }
  ];

  // Helper Components
  const MetricCard = ({ title, value, icon: Icon, color, subtitle, trend }) => {
    const colorClasses = {
      blue: 'text-blue-600 dark:text-blue-400',
      orange: 'text-orange-600 dark:text-orange-400',
      green: 'text-green-600 dark:text-green-400',
      purple: 'text-purple-600 dark:text-purple-400',
    };

    const iconBgClasses = {
      blue: 'bg-gradient-to-br from-blue-500/20 to-indigo-500/20 dark:from-blue-500/30 dark:to-indigo-500/30',
      orange: 'bg-gradient-to-br from-orange-500/20 to-amber-500/20 dark:from-orange-500/30 dark:to-amber-500/30',
      green: 'bg-gradient-to-br from-green-500/20 to-teal-500/20 dark:from-green-500/30 dark:to-teal-500/30',
      purple: 'bg-gradient-to-br from-purple-500/20 to-indigo-500/20 dark:from-purple-500/30 dark:to-indigo-500/30',
    };

    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:translate-y-[-2px] group min-h-[160px] flex flex-col">
        <div className="flex items-start justify-between">
          <div className={`w-14 h-14 ${iconBgClasses[color]} rounded-xl flex items-center justify-center shadow-inner`}>
            <Icon className={`w-7 h-7 ${colorClasses[color]} group-hover:scale-110 transition-transform duration-300`} />
          </div>
          {trend && (
            <span className={`text-sm font-medium px-3 py-1 rounded-full ${
              trend.isPositive 
                ? 'text-green-600 dark:text-green-400 bg-green-100/50 dark:bg-green-900/30' 
                : 'text-red-600 dark:text-red-400 bg-red-100/50 dark:bg-red-900/30'
            }`}>
              {trend.value}
            </span>
          )}
        </div>
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mt-3 mb-2 font-sans tracking-tight">{value}</h3>
        <div className="mt-auto">
          <p className="text-slate-600 dark:text-slate-300 font-medium">{title}</p>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">{subtitle}</p>
        </div>
      </div>
    );
  };

  const StatusCard = ({ title, value, subtitle, color, icon: Icon }) => {
    const colorClasses = {
      green: 'text-green-600 dark:text-green-400 bg-green-50/80 dark:bg-green-900/30',
      blue: 'text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-900/30',
      purple: 'text-purple-600 dark:text-purple-400 bg-purple-50/80 dark:bg-purple-900/30'
    };

    const iconColors = {
      green: 'text-green-600 dark:text-green-400',
      blue: 'text-blue-600 dark:text-blue-400',
      purple: 'text-purple-600 dark:text-purple-400'
    };

    return (
      <div className={`${colorClasses[color]} rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/50 hover:shadow-lg transition-all duration-300`}>
        <div className="flex items-center justify-between mb-4">
          <Icon className={`w-8 h-8 ${iconColors[color]}`} />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{value}</h3>
        <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{title}</p>
        <p className="text-xs text-slate-600 dark:text-slate-300">{subtitle}</p>
      </div>
    );
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'user':
        return <UserPlus className="w-5 h-5 text-blue-600" />;
      case 'lab':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'security':
        return <Shield className="w-5 h-5 text-red-600" />;
      case 'payment':
        return <DollarSign className="w-5 h-5 text-purple-600" />;
      case 'compliance':
        return <FileText className="w-5 h-5 text-orange-600" />;
      default:
        return <Activity className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50/50 via-white to-blue-50/30 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-800/30">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200/50 dark:border-slate-800/50 flex flex-col h-screen sticky top-0 overflow-hidden">
        {/* Logo and Brand */}
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white">AxisOne</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 -mt-0.5">Research Platform</p>
            </div>
          </Link>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <nav className="space-y-1">
            <button
              onClick={() => setActiveSection('Dashboard')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeSection === 'Dashboard'
                  ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-600 dark:text-blue-300 border border-blue-200/50 dark:border-blue-500/30'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className={`${activeSection === 'Dashboard' ? 'text-blue-600 dark:text-blue-300' : ''}`}>
                <BarChart3 className="w-5 h-5" />
              </div>
              <span>Dashboard</span>
              {activeSection === 'Dashboard' && (
                <div className="ml-auto w-2 h-2 bg-blue-600 dark:bg-blue-300 rounded-full"></div>
              )}
            </button>
            
            <Link to="/admin-panel">
              <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white">
                <Settings className="w-5 h-5" />
                <span>Admin Panel</span>
              </button>
            </Link>
            
            <button
              onClick={() => setActiveSection('Security & Compliance')}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeSection === 'Security & Compliance'
                  ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-600 dark:text-blue-300 border border-blue-200/50 dark:border-blue-500/30'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className={`${activeSection === 'Security & Compliance' ? 'text-blue-600 dark:text-blue-300' : ''}`}>
                <Shield className="w-5 h-5" />
              </div>
              <span>Security & Compliance</span>
              {activeSection === 'Security & Compliance' && (
                <div className="ml-auto w-2 h-2 bg-blue-600 dark:bg-blue-300 rounded-full"></div>
              )}
            </button>
          </nav>
        </div>

        {/* Trust Icons - As per .cursorrules */}
        <div className="px-3 py-3 border-t border-slate-200/50 dark:border-slate-800/50">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <div className="bg-green-50 dark:bg-green-500/20 px-2 py-1 rounded-lg flex items-center">
              <CheckCircle className="w-3 h-3 text-green-600 dark:text-green-300 mr-1" />
              <span className="text-xs font-medium text-green-600 dark:text-green-300">Verified</span>
            </div>
            <div className="bg-blue-50 dark:bg-blue-500/20 px-2 py-1 rounded-lg flex items-center">
              <Shield className="w-3 h-3 text-blue-600 dark:text-blue-300 mr-1" />
              <span className="text-xs font-medium text-blue-600 dark:text-blue-300">Secure</span>
            </div>
          </div>

          {/* Logout Button */}
          <button className="w-full flex items-center justify-center space-x-2 px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-700/50 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-all duration-200 text-sm">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header - Only on the right side */}
        <header className="fixed top-0 left-64 right-0 z-50 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 shadow-sm">
          <div className="px-6 h-16 flex items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-96">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              </div>
              <input
                type="search"
                placeholder="Search across your research ecosystem..."
                className="w-full py-2.5 pl-10 pr-4 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
              />
            </div>
            
            {/* Right Side Controls */}
            <div className="flex items-center space-x-3">
              {/* Theme Toggle */}
              <DarkModeToggle onThemeChange={(isDark) => {
                if (setDarkMode) setDarkMode(isDark);
              }} />
              
              {/* Notifications */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => {
                    setNotificationsOpen(!notificationsOpen);
                  }}
                  className="w-9 h-9 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors relative"
                >
                  <Bell className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-medium">
                    2
                  </span>
                </button>
                
                {/* Notifications Dropdown */}
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                      <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                      <button className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300">Mark all as read</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map(notification => (
                        <div 
                          key={notification.id} 
                          className={`p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer ${notification.type === 'warning' ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                        >
                          <div className="flex justify-between mb-1">
                            <h4 className="font-medium text-sm text-slate-900 dark:text-white">{notification.title}</h4>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{notification.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-slate-200 dark:border-slate-700 text-center">
                      <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300">View all notifications</button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* User Profile */}
              <div className="relative" ref={userDropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-700 rounded-lg pl-2 pr-3 py-2 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                    DR
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">Dr. Richardson</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">Principal Researcher</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                </button>
                
                {/* User Dropdown */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold shadow-sm">
                          DR
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Dr. Richardson</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">richardson@axisone.research</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-2">
                      <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                        <User className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        <span className="text-sm text-slate-700 dark:text-slate-200">My Profile</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                        <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                        <span className="text-sm text-slate-700 dark:text-slate-200">Account Settings</span>
                      </button>
                    </div>
                    <div className="p-2 border-t border-slate-200 dark:border-slate-700">
                      <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors text-red-600 dark:text-red-400">
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content Area - Added padding-top for fixed header */}
        <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-50/30 to-blue-50/20 dark:from-gray-900/30 dark:to-gray-800/20 pt-16">
          <div className="p-6 max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">Admin Dashboard</h1>
                  <p className="text-slate-600 dark:text-slate-300 font-medium mt-2">Platform administration and management center</p>
                </div>
                {/* Admin Mode Badge */}
                <div className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-full shadow-md">
                  Admin Mode
                </div>
              </div>
            </div>

            {/* Platform Overview Section */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-lg shadow-slate-100/50 dark:shadow-slate-900/50 hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60 transition-all duration-300 ease-in-out mb-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Platform Overview</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Key performance indicators and system health</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {platformMetrics.map((metric, index) => (
                  <MetricCard key={index} {...metric} />
                ))}
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-lg shadow-slate-100/50 dark:shadow-slate-900/50 hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60 transition-all duration-300 ease-in-out mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">System Status</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Real-time platform health monitoring</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {systemStatus.map((status, index) => (
                  <StatusCard key={index} {...status} />
                ))}
              </div>
            </div>

            {/* Recent Platform Activity */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-lg shadow-slate-100/50 dark:shadow-slate-900/50 hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60 transition-all duration-300 ease-in-out mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Recent Platform Activity</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Latest user actions and system events</p>
                </div>
              </div>
              
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-lg flex items-center justify-center">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{activity.title}</h4>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{activity.timestamp}</span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">{activity.description}</p>
                      {activity.user && (
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                            <span className="text-white text-xs font-bold">{activity.user.avatar}</span>
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{activity.user.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Analytics */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-lg shadow-slate-100/50 dark:shadow-slate-900/50 hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60 transition-all duration-300 ease-in-out mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Platform Analytics</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Detailed insights and reporting</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {analyticsMetrics.map((metric, index) => (
                  <div key={index} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <metric.icon className={`w-8 h-8 ${
                        metric.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                        metric.color === 'green' ? 'text-green-600 dark:text-green-400' :
                        metric.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                        'text-orange-600 dark:text-orange-400'
                      }`} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{metric.value}</h3>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{metric.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{metric.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Usage Analytics */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-6 shadow-lg shadow-slate-100/50 dark:shadow-slate-900/50 hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-slate-900/60 transition-all duration-300 ease-in-out mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Usage Analytics</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Platform usage trends and patterns</p>
                </div>
              </div>
              
              {/* Placeholder for charts */}
              <div className="h-64 bg-slate-50 dark:bg-slate-700/50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart className="w-16 h-16 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Interactive charts coming soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

