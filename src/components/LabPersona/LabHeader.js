import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { setCurrentView } from '../../redux/slices/labPersonaSlice';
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
  HelpCircle,
  Menu,
  X
} from 'lucide-react';
import DarkModeToggle from '../DarkModeToggle';

function LabHeader({ darkMode, toggleDarkMode, dispatch, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const navigate = useNavigate();
  const [localDarkMode, setLocalDarkMode] = useState(darkMode);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationCount, setNotificationCount] = useState(2);
  const userDropdownRef = useRef(null);
  const notificationRef = useRef(null);
  
  // User data
  const userData = {
    name: 'Dr. Richardson',
    role: 'Lab Manager',
    avatar: 'DR',
    email: 'richardson@AxisOne.lab'
  };
  
  // Mock notifications
  const notifications = [
    {
      id: 1,
      title: 'New sample request received',
      message: 'Dr. Sarah Chen submitted a new analysis request',
      time: '2 hours ago',
      read: false
    },
    {
      id: 2,
      title: 'Analysis completed',
      message: 'Genomic sequencing results are ready for review',
      time: '4 hours ago',
      read: false
    },
    {
      id: 3,
      title: 'Equipment maintenance scheduled',
      message: 'Mass spectrometer maintenance scheduled for tomorrow',
      time: '1 day ago',
      read: true
    }
  ];

  // Navigation handlers
  const handleViewProfile = () => {
    navigate('/lab-profile');
    dispatch(setCurrentView('profile'));
    setShowUserDropdown(false);
  };

  const handleSettings = () => {
    navigate('/lab-settings');
    dispatch(setCurrentView('settings'));
    setShowUserDropdown(false);
  };

  const handleLogout = () => {
    navigate('/');
    setShowUserDropdown(false);
  };

  const handleViewAllNotifications = () => {
    navigate('/lab-notifications');
    dispatch(setCurrentView('notifications'));
    setShowNotifications(false);
  };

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
    <header className="fixed top-0 left-0 right-0 lg:left-80 z-40 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50 shadow-sm">
      <div className="px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen && setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
        {/* Search Bar - Hidden on mobile, shown on tablet+ */}
        <div className="hidden sm:block relative flex-1 max-w-md mx-4">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          </div>
          <input
            type="search"
            placeholder="Search across your lab ecosystem..."
            className="w-full py-2.5 pl-10 pr-4 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
          />
        </div>
        
        {/* Right Side Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Search Button - Mobile only */}
          <button className="sm:hidden w-9 h-9 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
            <Search className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </button>
          
          {/* Theme Toggle - Now visible on all screen sizes */}
          <div>
            <DarkModeToggle onThemeChange={(isDark) => {
              setLocalDarkMode(isDark);
              if (toggleDarkMode) toggleDarkMode();
            }} />
          </div>
          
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
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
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
                  <button 
                    onClick={handleViewAllNotifications}
                    className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300"
                  >
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* User Profile */}
          <div className="relative" ref={userDropdownRef}>
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center space-x-2 sm:space-x-3 bg-slate-100 dark:bg-slate-700 rounded-lg pl-2 pr-2 sm:pr-3 py-2 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                {userData.avatar}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{userData.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{userData.role}</p>
              </div>
              <ChevronDown className="hidden sm:block w-4 h-4 text-slate-500 dark:text-slate-400" />
            </button>
            
            {/* User Dropdown */}
            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-48 sm:w-56 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                <div className="py-1">
                  <button onClick={handleViewProfile} className="w-full flex items-center space-x-3 px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <User className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-200">View Profile</span>
                  </button>
                  <button onClick={handleSettings} className="w-full flex items-center space-x-3 px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <Settings className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-200">Settings</span>
                  </button>
                  <hr className="border-gray-200 dark:border-gray-700 my-1" />
                  <button onClick={handleLogout} className="w-full flex items-center space-x-3 px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <LogOut className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-red-600 dark:text-red-400">Logout</span>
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

export default LabHeader;
