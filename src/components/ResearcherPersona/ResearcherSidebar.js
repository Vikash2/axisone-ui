import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Home,
  FileText,
  PlusCircle,
  MapPin,
  Users,
  HelpCircle,
  LifeBuoy,
  LogOut,
  User,
  Shield,
  CheckCircle,
  Settings,
  Microscope
} from 'lucide-react';

function ResearcherSidebar({ currentView, setCurrentView }) {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" />, path: '/researcher-dashboard' },
    { id: 'projects', label: 'My Projects', icon: <FileText className="w-5 h-5" />, path: '/researcher-projects' },
    { id: 'newRequest', label: 'New Request', icon: <PlusCircle className="w-5 h-5" />, path: '/researcher-new-request' },
    { id: 'nearbyLabs', label: 'Nearby Labs', icon: <MapPin className="w-5 h-5" />, path: '/researcher-nearby-labs' },
    { id: 'myTeam', label: 'My Team', icon: <Users className="w-5 h-5" />, path: '/researcher-my-team' },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" />, path: '/researcher-profile' },
    { id: 'support', label: 'Support', icon: <LifeBuoy className="w-5 h-5" />, path: '/researcher-support' },
    { id: 'help', label: 'Help', icon: <HelpCircle className="w-5 h-5" />, path: '/researcher-help' },
  ];

  const handleNavigation = (item) => {
    setCurrentView(item.id);
    navigate(item.path);
  };

  return (
    <div className="w-80 bg-white dark:bg-gray-900 border-r border-gray-100/80 dark:border-gray-800/80 flex flex-col h-screen sticky top-0 overflow-hidden shadow-[0_0_50px_0_rgba(0,0,0,0.03)] dark:shadow-[0_0_50px_0_rgba(0,0,0,0.2)]">
      {/* Logo and Brand */}
      <div className="p-6 border-b border-gray-100/60 dark:border-gray-800/60">
        <Link to="/" className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20">
            <Microscope className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">AxisOne</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wide">Research Platform</p>
          </div>
        </Link>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto p-6">
        <nav className="space-y-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item)}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-2xl transition-all duration-300 group relative ${
                currentView === item.id
                  ? 'bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white shadow-lg shadow-blue-500/30 border border-blue-500/20'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50/70 dark:hover:bg-gray-800/50'
              }`}
            >
              <div className={`w-5 h-5 transition-all duration-300 ${
                currentView === item.id ? 'text-white scale-110' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 group-hover:scale-105'
              }`}>
                {item.icon}
              </div>
              <span className={`font-semibold text-[15px] tracking-tight ${
                currentView === item.id ? 'text-white' : 'text-gray-700 dark:text-gray-300'
              }`}>
                {item.label}
              </span>
              {currentView === item.id && (
                <div className="absolute right-4 w-2 h-2 bg-white rounded-full shadow-lg"></div>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Trust Icons - As per .cursorrules */}
      <div className="p-6 border-t border-gray-100/60 dark:border-gray-800/60">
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
        <button className="w-full flex items-center space-x-4 px-4 py-3 rounded-2xl transition-all duration-300 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50/70 dark:hover:bg-red-900/20 group">
          <LogOut className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-red-500 dark:group-hover:text-red-400 transition-all duration-300 group-hover:scale-105" />
          <span className="font-semibold text-[15px] tracking-tight text-gray-700 dark:text-gray-300">Logout</span>
        </button>
      </div>
    </div>
  );
}

export default ResearcherSidebar;
