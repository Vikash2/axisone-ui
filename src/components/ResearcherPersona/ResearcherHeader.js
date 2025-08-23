import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  ChevronDown, 
  LogOut, 
  Settings, 
  User, 
  Moon, 
  Sun,
  MessageSquare,
  HelpCircle
} from 'lucide-react';

function ResearcherHeader({ darkMode, toggleDarkMode }) {
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationCount, setNotificationCount] = useState(2);
  const userDropdownRef = useRef(null);
  const notificationRef = useRef(null);
  
  // User data
  const userData = {
    name: 'Dr. Richardson',
    role: 'Principal Researcher',
    avatar: 'DR',
    email: 'richardson@AxisOne.research'
  };
  
  // Mock notifications
  const notifications = [
    {
      id: 1,
      title: 'New comment on your project',
      message: 'Dr. Sarah Chen commented on Neural Network Analysis',
      time: '2 hours ago',
      read: false
    },
    {
      id: 2,
      title: 'Analysis completed',
      message: 'Genomic sequencing results are ready for download',
      time: '4 hours ago',
      read: false
    },
    {
      id: 3,
      title: 'Team member added',
      message: 'Dr. Emily Watson joined your research team',
      time: '1 day ago',
      read: true
    }
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="fixed top-0 left-64 right-0 z-50 bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-700/50 shadow-md py-1">
      <div className="px-6 h-16 flex items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-96">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          </div>
          <input
            type="search"
            placeholder="Search across your research ecosystem..."
            className="w-full py-2 pl-10 pr-4 bg-slate-100/70 dark:bg-slate-700/50 border border-slate-200/70 dark:border-slate-600/50 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
          />
        </div>
        
        {/* Right Side Controls */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-9 h-9 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-amber-500" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700" />
            )}
          </button>
          
          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                if (showNotifications) setNotificationCount(0);
              }}
              className="w-9 h-9 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors relative"
            >
              <Bell className="w-5 h-5 text-slate-700 dark:text-slate-200" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-medium">
                  {notificationCount}
                </span>
              )}
            </button>
            
            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-3 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                  <h3 className="font-medium text-slate-900 dark:text-white">Notifications</h3>
                  <button className="text-xs text-blue-600 dark:text-blue-400">Mark all as read</button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className={`p-3 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${!notification.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                    >
                      <div className="flex justify-between">
                        <h4 className="font-medium text-sm text-slate-900 dark:text-white">{notification.title}</h4>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{notification.time}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{notification.message}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2 border-t border-slate-200 dark:border-slate-700 text-center">
                  <button className="text-sm text-blue-600 dark:text-blue-400 font-medium">View all notifications</button>
                </div>
              </div>
            )}
          </div>
          
          {/* User Profile */}
          <div className="relative" ref={userDropdownRef}>
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-700 rounded-full pl-2 pr-3 py-1.5 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                {userData.avatar}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-slate-900 dark:text-white leading-tight">{userData.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{userData.role}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </button>
            
            {/* User Dropdown */}
            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                      {userData.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{userData.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{userData.email}</p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <User className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">My Profile</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <Settings className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">Account Settings</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <MessageSquare className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">Messages</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <HelpCircle className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">Help & Support</span>
                  </button>
                </div>
                <div className="p-2 border-t border-slate-200 dark:border-slate-700">
                  <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors text-red-600 dark:text-red-400">
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default ResearcherHeader;
