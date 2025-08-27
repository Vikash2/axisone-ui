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
  Settings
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
    <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200/50 dark:border-slate-800/50 flex flex-col h-screen sticky top-0 overflow-hidden">
      {/* Logo and Brand */}
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">S</span>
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
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                currentView === item.id
                  ? 'bg-blue-50 dark:bg-blue-600/20 text-blue-600 dark:text-blue-300 border border-blue-200/50 dark:border-blue-500/30'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className={`${currentView === item.id ? 'text-blue-600 dark:text-blue-300' : ''}`}>
                {item.icon}
              </div>
              <span>{item.label}</span>
              {currentView === item.id && (
                <div className="ml-auto w-2 h-2 bg-blue-600 dark:bg-blue-300 rounded-full"></div>
              )}
            </button>
          ))}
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
  );
}

export default ResearcherSidebar;
