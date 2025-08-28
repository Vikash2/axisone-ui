import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Bell,
  ChevronDown,
  LogOut,
  Settings,
  User,
  CheckCircle,
  Shield,
  Users,
  Building2,
  Target,
  BarChart3,
  Plus,
  Download,
  Edit,
  Ban,
  Trash2,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  MapPin,
  Save,
  TrendingUp,
  DollarSign,
  Activity,
  BarChart,
  FileText,
  AlertTriangle,
  Lock,
  Eye,
  Award,
  Clock,
  MoreVertical,
  Info,
  Check
} from 'lucide-react';
import DarkModeToggle from '../DarkModeToggle';

function SecurityCompliance({ darkMode, setDarkMode }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All Users');
  const [selectedLabFilter, setSelectedLabFilter] = useState('All Labs');
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedLabs, setSelectedLabs] = useState([]);
  const [selectAllLabs, setSelectAllLabs] = useState(false);
  const [labsPerPage] = useState(6);
  const [currentLabPage, setCurrentLabPage] = useState(1);
  
  // System Settings state
  const [maxFileUploadSize, setMaxFileUploadSize] = useState(100);
  const [require2FA, setRequire2FA] = useState(true);
  const [emailNotificationFrequency, setEmailNotificationFrequency] = useState('daily');
  
  const notificationRef = useRef(null);
  const userDropdownRef = useRef(null);
  const filterDropdownRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
      if (filterDropdownRef.current && !filterDropdownRef.current.contains(event.target)) {
        setFilterDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Open modal function
  const openModal = (type, user) => {
    setModalType(type);
    setSelectedUser(user);
    setModalOpen(true);
  };

  // Close modal function
  const closeModal = () => {
    setModalOpen(false);
    setModalType('');
    setSelectedUser(null);
  };

  // Get modal content based on type
  const getModalContent = () => {
    if (!selectedUser) return null;
    
    // Check if it's a laboratory item
    const isLab = selectedUser.specializations !== undefined;
    const entityType = isLab ? 'Laboratory' : 'User';
    
    switch (modalType) {
      case 'edit':
        return {
          title: `Edit ${selectedUser.name}`,
          message: 'Edit the details for this item.',
          primaryButton: 'Save Changes',
          primaryColor: 'bg-blue-600 hover:bg-blue-700'
        };
      case 'verify':
        return {
          title: `Verify ${selectedUser.name}`,
          message: `Are you sure you want to verify this ${entityType.toLowerCase()}? This will grant them full platform access.`,
          primaryButton: `Verify ${entityType}`,
          primaryColor: 'bg-green-600 hover:bg-green-700'
        };
      case 'suspend':
        return {
          title: `Suspend ${selectedUser.name}`,
          message: `Are you sure you want to suspend this ${entityType.toLowerCase()}? They will lose access to the platform.`,
          primaryButton: `Suspend ${entityType}`,
          primaryColor: 'bg-orange-600 hover:bg-orange-700'
        };
      case 'reject':
        return {
          title: `Reject ${selectedUser.name}`,
          message: `Are you sure you want to reject this ${entityType.toLowerCase()}? This action cannot be undone.`,
          primaryButton: `Reject ${entityType}`,
          primaryColor: 'bg-red-600 hover:bg-red-700'
        };
      case 'delete':
        return {
          title: `Delete ${selectedUser.name}`,
          message: `Are you sure you want to delete this ${entityType.toLowerCase()}? This action cannot be undone.`,
          primaryButton: `Delete ${entityType}`,
          primaryColor: 'bg-red-600 hover:bg-red-700'
        };
      default:
        return null;
    }
  };

  // Tab configuration for Security & Compliance
  const tabs = [
    { name: 'Overview', icon: BarChart3 },
    { name: 'Audit Management', icon: FileText },
    { name: 'Issue Tracking', icon: AlertTriangle },
    { name: 'Security Center', icon: Shield },
    { name: 'Report Generation', icon: Download },
    { name: 'Lab Qualification', icon: Award }
  ];

  // Security Overview Metrics
  const securityMetrics = [
    {
      title: 'Compliance Rate',
      value: '50%',
      subtitle: 'Overall compliance',
      color: 'green',
      icon: Shield,
      trend: 'up',
      change: '+2%'
    },
    {
      title: 'Non-Compliant',
      value: '1',
      subtitle: 'Need attention',
      color: 'orange',
      icon: AlertTriangle,
      trend: 'up',
      change: '-1'
    },
    {
      title: 'Pending Reviews',
      value: '0',
      subtitle: 'Awaiting audit',
      color: 'blue',
      icon: Clock,
      trend: 'down',
      change: '+3'
    },
    {
      title: 'Critical Issues',
      value: '0',
      subtitle: 'High priority',
      color: 'purple',
      icon: AlertTriangle,
      trend: 'neutral',
      change: '0'
    }
  ];

  // Mock laboratory data
  const laboratories = [
    {
      id: 1,
      name: 'Stanford Genomics Institute',
      location: 'Stanford, CA',
      rating: 4.9,
      status: 'verified',
      specializations: ['Genomics', 'Bioinformatics', 'Precision Medicine'],
      activeProjects: 89,
      revenue: '$2.4M',
      joined: 'Jan 2020',
      lastAudit: 'Dec 2024',
      avatar: 'SGI',
      avatarColor: 'bg-blue-600'
    },
    {
      id: 2,
      name: 'MIT Proteomics Core',
      location: 'Cambridge, MA',
      rating: 4.8,
      status: 'verified',
      specializations: ['Mass Spectrometry', 'Proteomics', 'Structural Biology'],
      activeProjects: 42,
      revenue: '$1.8M',
      joined: 'Mar 2021',
      lastAudit: 'Nov 2024',
      avatar: 'MPC',
      avatarColor: 'bg-green-600'
    }
  ];

  // Mock user data
  const users = [
    {
      id: 1,
      name: 'Dr. Richardson',
      email: 'richardson@stanford.edu',
      organization: 'Stanford Research Institute',
      role: 'researcher',
      status: 'active',
      projects: 24,
      lastActive: '2 hours ago',
      avatar: 'DR',
      avatarColor: 'bg-blue-600'
    }
  ];

  // Mock notifications
  const notifications = [
    { id: 1, title: 'Security audit completed for MIT Lab', time: '10 min ago', type: 'success' },
    { id: 2, title: 'Compliance review required for 3 labs', time: '1 hour ago', type: 'warning' }
  ];

  // Security Alerts data
  const securityAlerts = [
    {
      id: 1,
      title: 'Unusual login pattern detected',
      description: 'Multiple failed login attempts from IP address 192.168.1.100',
      timestamp: '2 hours ago',
      affected: 'User Account: dr.smith@lab.com',
      severity: 'warning',
      status: 'new',
      icon: AlertTriangle
    },
    {
      id: 2,
      title: 'Data backup completed successfully',
      description: 'Weekly automated backup of compliance records completed',
      timestamp: '1 day ago',
      affected: 'All Systems',
      severity: 'info',
      status: 'acknowledged',
      icon: Info
    },
    {
      id: 3,
      title: 'SSL certificate renewal required',
      description: 'Certificate for lab.axisone.com expires in 7 days',
      timestamp: '3 hours ago',
      affected: 'Web Services: lab.axisone.com',
      severity: 'warning',
      status: 'pending',
      icon: AlertTriangle
    }
  ];

  // System Security Status data
  const systemStatusMetrics = [
    {
      id: 1,
      title: 'System Health',
      value: '99.9%',
      subtitle: 'Uptime',
      description: 'All systems operational',
      color: 'green',
      icon: Check
    },
    {
      id: 2,
      title: 'Active Sessions',
      value: '3,247',
      subtitle: 'Online now',
      description: 'Current user sessions',
      color: 'blue',
      icon: Activity
    },
    {
      id: 3,
      title: 'API Performance',
      value: '127ms',
      subtitle: 'Response time',
      description: 'Average response time',
      color: 'purple',
      icon: TrendingUp
    }
  ];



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
            <Link to="/admin-dashboard">
              <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white">
                <BarChart3 className="w-5 h-5" />
                <span>Dashboard</span>
              </button>
            </Link>
            
            <Link to="/admin-panel">
              <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white">
                <Settings className="w-5 h-5" />
                <span>Admin Panel</span>
              </button>
            </Link>
            
            <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 bg-blue-50 dark:bg-blue-600/20 text-blue-600 dark:text-blue-300 border border-blue-200/50 dark:border-blue-500/30">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-300" />
              <span>Security & Compliance</span>
              <div className="ml-auto w-2 h-2 bg-blue-600 dark:bg-blue-300 rounded-full"></div>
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
                placeholder="Search security and compliance..."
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
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="w-9 h-9 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors relative"
                >
                  <Bell className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-medium">
                    2
                  </span>
                </button>
                
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                      <h3 className="font-semibold text-slate-900 dark:text-white">Security Alerts</h3>
                      <button className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300">Mark all as read</button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map(notification => (
                        <div 
                          key={notification.id} 
                          className="p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer"
                        >
                          <div className="flex justify-between mb-1">
                            <h4 className="font-medium text-sm text-slate-900 dark:text-white">{notification.title}</h4>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{notification.time}</span>
                          </div>
                        </div>
                      ))}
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
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">Security Administrator</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                </button>
                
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
            {/* Page Header - Outside the box */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">Security & Compliance Administration</h1>
                  <p className="text-slate-600 dark:text-slate-300 font-medium mt-2">Administrative oversight of platform security and compliance management</p>
                </div>
              </div>
            </div>

            {/* Tabs - Outside the box, on top */}
            <div className="mb-6">
              <div className="bg-slate-100 dark:bg-slate-700 rounded-xl p-1 flex w-full">
                {tabs.map((tab) => (
                  <button
                    key={tab.name}
                    onClick={() => setActiveTab(tab.name)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.name
                        ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* White Background Wrapper */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 p-8">

            {/* Overview Tab Content */}
            {activeTab === 'Overview' && (
              <div className="space-y-6">
                {/* Security Metrics Cards */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Platform Security & Compliance</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Administrative oversight of security and compliance across the platform</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                     {securityMetrics.map((metric, index) => {
                     const getIconBackgroundClasses = (color) => {
                       switch(color) {
                         case 'green': return 'bg-gradient-to-br from-green-500/20 to-teal-500/20 dark:from-green-500/30 dark:to-teal-500/30';
                         case 'blue': return 'bg-gradient-to-br from-blue-500/20 to-indigo-500/20 dark:from-blue-500/30 dark:to-indigo-500/30';
                         case 'orange': return 'bg-gradient-to-br from-orange-500/20 to-amber-500/20 dark:from-orange-500/30 dark:to-amber-500/30';
                         case 'purple': return 'bg-gradient-to-br from-purple-500/20 to-indigo-500/20 dark:from-purple-500/30 dark:to-indigo-500/30';
                         default: return 'bg-gradient-to-br from-slate-500/20 to-gray-500/20 dark:from-slate-500/30 dark:to-gray-500/30';
                       }
                     };

                     return (
                       <div
                         key={index}
                         className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 dark:border-gray-700/30 rounded-2xl p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3),0_4px_16px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.12),0_8px_24px_-4px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_48px_-8px_rgba(0,0,0,0.4),0_8px_24px_-4px_rgba(0,0,0,0.25)] hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-500 hover:-translate-y-2 group cursor-pointer"
                       >
                         <div className="flex items-center justify-between mb-4">
                           <div className={`w-14 h-14 ${getIconBackgroundClasses(metric.color)} rounded-xl flex items-center justify-center shadow-inner`}>
                             <metric.icon className={`w-7 h-7 ${
                               metric.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                               metric.color === 'green' ? 'text-green-600 dark:text-green-400' :
                               metric.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                               'text-orange-600 dark:text-orange-400'
                             } group-hover:scale-110 transition-transform duration-300`} />
                           </div>
                          <div className={`text-sm font-bold px-3 py-1 rounded-full ${
                            metric.trend === 'up' ? 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30 border border-green-200/50 dark:border-green-800/50' :
                            metric.trend === 'down' ? 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30 border border-red-200/50 dark:border-red-800/50' :
                            'text-slate-700 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/50'
                          }`}>
                            {metric.change}
                          </div>
                        </div>
                        <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">{metric.value}</div>
                        <h3 className="text-[15px] font-semibold text-gray-600 dark:text-gray-300 leading-tight mb-1">{metric.title}</h3>
                        <p className="text-sm text-gray-400 dark:text-gray-500 font-medium">{metric.subtitle}</p>
                      </div>
                    );
                  })}
                                 </div>

               </div>
             )}

            </div>

            {/* Placeholder for other tabs */}
            {activeTab !== 'Overview' && (
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/50 dark:border-slate-700/50 p-12 shadow-lg text-center">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{activeTab}</h2>
                <p className="text-slate-600 dark:text-slate-400">This section is under development.</p>
              </div>
            )}

            {/* Security Alerts Section - Separate Box (Always Visible) */}
            <div className="mt-8 bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 p-8">
              {/* Security Alerts Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">Security Alerts</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Recent security events and notifications requiring administrative action</p>
                </div>
              </div>

              {/* Security Alerts List */}
              <div className="space-y-4">
                {securityAlerts.map((alert) => {
                  const getSeverityBadge = (severity, status) => {
                    if (severity === 'warning') {
                      if (status === 'new') {
                        return (
                          <>
                            <span className="px-2 py-1 bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 text-xs font-medium rounded mr-2">
                              warning
                            </span>
                            <span className="px-2 py-1 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-medium rounded">
                              new
                            </span>
                          </>
                        );
                      } else if (status === 'pending') {
                        return (
                          <>
                            <span className="px-2 py-1 bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 text-xs font-medium rounded mr-2">
                              warning
                            </span>
                            <span className="px-2 py-1 bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 text-xs font-medium rounded">
                              pending
                            </span>
                          </>
                        );
                      } else {
                        return (
                          <span className="px-2 py-1 bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 text-xs font-medium rounded">
                            warning
                          </span>
                        );
                      }
                    } else if (severity === 'info') {
                      return (
                        <>
                          <span className="px-2 py-1 bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 text-xs font-medium rounded mr-2">
                            info
                          </span>
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs font-medium rounded">
                            acknowledged
                          </span>
                        </>
                      );
                    }
                  };

                  const IconComponent = alert.icon;

                  return (
                    <div key={alert.id} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/50 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-colors">
                      <div className="flex items-start justify-between">
                        {/* Left side - Icon and content */}
                        <div className="flex items-start space-x-4 flex-1">
                          {/* Icon */}
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            alert.severity === 'warning' ? 'bg-orange-100 dark:bg-orange-900/30' : 'bg-blue-100 dark:bg-blue-900/30'
                          }`}>
                            <IconComponent className={`w-5 h-5 ${
                              alert.severity === 'warning' ? 'text-orange-600 dark:text-orange-400' : 'text-blue-600 dark:text-blue-400'
                            }`} />
                          </div>

                          {/* Content */}
                          <div className="flex-1">
                            {/* Title and badges */}
                            <div className="flex items-center mb-2">
                              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mr-3">{alert.title}</h3>
                              {getSeverityBadge(alert.severity, alert.status)}
                            </div>

                            {/* Description */}
                            <p className="text-slate-600 dark:text-slate-300 mb-2">{alert.description}</p>

                            {/* Metadata */}
                            <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 space-x-4">
                              <span>{alert.timestamp}</span>
                              <span>Affected: {alert.affected}</span>
                            </div>
                          </div>
                        </div>

                        {/* Right side - Actions */}
                        <div className="flex items-center space-x-3 ml-4">
                          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                            Investigate
                          </button>
                          <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* System Security Status Section - Additional Box */}
            <div className="mt-8 bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 p-8">
              {/* System Security Status Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">System Security Status</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Real-time platform security monitoring</p>
                </div>
              </div>

              {/* System Status Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {systemStatusMetrics.map((metric) => {
                  const getIconBackgroundClasses = (color) => {
                    switch(color) {
                      case 'green': return 'bg-green-100 dark:bg-green-900/30';
                      case 'blue': return 'bg-blue-100 dark:bg-blue-900/30';
                      case 'purple': return 'bg-purple-100 dark:bg-purple-900/30';
                      default: return 'bg-slate-100 dark:bg-slate-900/30';
                    }
                  };

                  const getIconColorClasses = (color) => {
                    switch(color) {
                      case 'green': return 'text-green-600 dark:text-green-400';
                      case 'blue': return 'text-blue-600 dark:text-blue-400';
                      case 'purple': return 'text-purple-600 dark:text-purple-400';
                      default: return 'text-slate-600 dark:text-slate-400';
                    }
                  };

                  const getValueColorClasses = (color) => {
                    switch(color) {
                      case 'green': return 'text-green-600 dark:text-green-400';
                      case 'blue': return 'text-blue-600 dark:text-blue-400';
                      case 'purple': return 'text-purple-600 dark:text-purple-400';
                      default: return 'text-slate-900 dark:text-white';
                    }
                  };

                  const IconComponent = metric.icon;

                  return (
                    <div key={metric.id} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6 border border-slate-200/50 dark:border-slate-600/50 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-colors">
                      {/* Header with Icon and Title inline */}
                      <div className="flex items-start space-x-4 mb-3">
                        {/* Icon */}
                        <div className={`w-12 h-12 ${getIconBackgroundClasses(metric.color)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <IconComponent className={`w-6 h-6 ${getIconColorClasses(metric.color)}`} />
                        </div>

                        {/* Title and Description */}
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">{metric.title}</h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{metric.description}</p>
                        </div>
                      </div>

                      {/* Value and Subtitle */}
                      <div className="flex items-end justify-between">
                        <div>
                          <div className={`text-2xl font-bold ${getValueColorClasses(metric.color)} leading-none`}>
                            {metric.value}
                          </div>
                          <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            {metric.subtitle}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-md mx-4">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {getModalContent()?.title}
              </h2>
              <button
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6">
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                {getModalContent()?.message}
              </p>
              
              {/* Modal Actions */}
              <div className="flex items-center justify-end space-x-3">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Handle the action based on modalType
                    console.log(`${modalType} action for user:`, selectedUser);
                    closeModal();
                  }}
                  className={`px-4 py-2 text-white rounded-lg font-medium transition-colors ${
                    getModalContent()?.primaryColor || 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {getModalContent()?.primaryButton}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SecurityCompliance;
