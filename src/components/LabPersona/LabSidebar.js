import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { setCurrentView } from '../../redux/slices/labPersonaSlice';
import {
  Home,
  FileText,
  ClipboardList,
  FolderOpen,
  BarChart3,
  Users,
  LifeBuoy,
  LogOut,
  Microscope
} from 'lucide-react';

function LabSidebar({ dispatch, contentAreaRef, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const navigate = useNavigate();
  const currentView = useSelector(state => state.labPersona.currentView);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/lab-dashboard' },
    { id: 'projects', label: 'My Projects', icon: FileText, path: '/lab-projects' },
    { id: 'projectRequests', label: 'Project Requests', icon: ClipboardList, path: '/lab-project-requests' },
    { id: 'documents', label: 'Documents', icon: FolderOpen, path: '/lab-documents' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/lab-analytics' },
    { id: 'myTeam', label: 'My Team', icon: Users, path: '/lab-my-team' },
    { id: 'support', label: 'Support', icon: LifeBuoy, path: '/lab-support' },
  ];

  const handleNavigation = (item) => {
    // Set the new view first using Redux
    dispatch(setCurrentView(item.id));
    navigate(item.path);
    // Close mobile menu after navigation
    if (setIsMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
    
    // Scroll to top with multiple fallbacks
    const scrollToTop = () => {
      try {
        // Try scrolling the content area ref first
        if (contentAreaRef && contentAreaRef.current) {
          contentAreaRef.current.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
          // Immediate backup
          contentAreaRef.current.scrollTop = 0;
        }
        
        // Fallback: scroll the window
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        // Immediate backup
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      } catch (error) {
        // Final fallback
        if (contentAreaRef && contentAreaRef.current) {
          contentAreaRef.current.scrollTop = 0;
        }
      }
    };
    
    // Use requestAnimationFrame for better timing
    requestAnimationFrame(() => {
      setTimeout(scrollToTop, 50);
    });
  };

  return (
    <div className={`
      fixed lg:static inset-y-0 left-0 z-50 
      w-80 lg:w-80 
      bg-white/98 dark:bg-gradient-to-br dark:from-gray-900/40 dark:via-slate-900/30 dark:to-gray-800/40 
      backdrop-blur-2xl border-r border-gray-100/80 dark:border-gray-700/20 
      flex flex-col h-screen overflow-hidden 
      shadow-[0_0_50px_0_rgba(0,0,0,0.03)] dark:shadow-[0_0_50px_0_rgba(0,0,0,0.15)]
      transform transition-transform duration-300 ease-in-out lg:transform-none
      ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      {/* Logo and Brand */}
      <div className="p-10 border-b border-gray-100/60 dark:border-gray-800/60">
        <Link to="/" className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20">
            <Microscope className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">AxisOne</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wide">Lab Platform</p>
          </div>
        </Link>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto p-8">
        <nav className="space-y-1">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item)}
                className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-50 via-blue-50 to-indigo-50 dark:from-blue-900/30 dark:via-blue-900/30 dark:to-indigo-900/30 text-blue-700 dark:text-blue-300 shadow-lg shadow-blue-500/10 border border-blue-100/50 dark:border-blue-800/50'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50/70 dark:hover:bg-gray-800/50'
                }`}
              >
                <Icon className={`w-5 h-5 transition-all duration-300 ${
                  isActive ? 'text-blue-600 dark:text-blue-400 scale-110' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 group-hover:scale-105'
                }`} />
                <span className={`font-semibold text-[15px] tracking-tight ${
                  isActive ? 'text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'
                }`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute right-4 w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full shadow-lg"></div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Logout Section */}
      <div className="p-8 border-t border-gray-100/60 dark:border-gray-800/60">
        {/* Logout Button */}
        <button className="w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50/70 dark:hover:bg-red-900/20 group">
          <LogOut className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-red-500 dark:group-hover:text-red-400 transition-all duration-300 group-hover:scale-105" />
          <span className="font-semibold text-[15px] tracking-tight text-gray-700 dark:text-gray-300">Logout</span>
        </button>
      </div>
    </div>
  );
}

export default LabSidebar;
