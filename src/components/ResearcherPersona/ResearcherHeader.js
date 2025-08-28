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
import DarkModeToggle from '../DarkModeToggle';

function ResearcherHeader({ darkMode, setDarkMode }) {
  const [localDarkMode, setLocalDarkMode] = useState(darkMode);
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
    <header className="fixed top-0 left-80 right-0 z-50 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 shadow-sm">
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
            setLocalDarkMode(isDark);
            if (setDarkMode) setDarkMode(isDark);
          }} />
          
          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                if (showNotifications) setNotificationCount(0);
              }}
              className="w-9 h-9 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors relative"
            >
              <Bell className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-medium">
                  {notificationCount}
                </span>
              )}
            </button>
            
            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                  <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                  <button className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300">Mark all as read</button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className={`p-4 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer ${!notification.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                    >
                      <div className="flex justify-between mb-1">
                        <h4 className="font-medium text-sm text-slate-900 dark:text-white">{notification.title}</h4>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{notification.time}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{notification.message}</p>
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
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-700 rounded-lg pl-2 pr-3 py-2 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                {userData.avatar}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{userData.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{userData.role}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            </button>
            
            {/* User Dropdown */}
            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold shadow-sm">
                      {userData.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{userData.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{userData.email}</p>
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
                  <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <MessageSquare className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">Messages</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <HelpCircle className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    <span className="text-sm text-slate-700 dark:text-slate-200">Help & Support</span>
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
  );
}

export default ResearcherHeader;
