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
  CheckCircle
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
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-screen sticky top-0 overflow-hidden">
      {/* Logo and Brand */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg relative">
            <div className="absolute inset-0 bg-blue-500 rounded-xl blur-md opacity-40"></div>
            <div className="text-white font-bold text-xl relative z-10">I</div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">AxisOne</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 -mt-1">Research Platform</p>
          </div>
        </Link>
      </div>

      {/* Navigation Menu - Scrollable */}
      <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
        <nav className="space-y-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item)}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-all duration-200 ${currentView === item.id
                  ? 'bg-gradient-to-r from-blue-50 via-blue-50 to-indigo-50 dark:from-blue-900/30 dark:via-blue-900/30 dark:to-indigo-900/30 text-blue-700 dark:text-blue-300 shadow-lg shadow-blue-500/10 border border-blue-100/50 dark:border-blue-800/50'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/30'
                }`}
            >
              <div>
                {item.icon}
              </div>
              <span className="font-medium">{item.label}</span>
              {currentView === item.id && (
                <div className="ml-auto">
                  <Shield className="w-4 h-4" />
                </div>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Trust Icons */}
      <div className="px-4 py-3 flex justify-center space-x-3 items-center">
        <div className="bg-white dark:bg-gray-800 px-3 py-2 rounded-full shadow-md border border-gray-100 dark:border-gray-700 flex items-center justify-center transition-transform hover:scale-105">
          <div className="text-green-500 flex items-center text-xs font-medium">
            <CheckCircle className="w-4 h-4 mr-1.5" />
            <span>Verified</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 px-3 py-2 rounded-full shadow-md border border-gray-100 dark:border-gray-700 flex items-center justify-center transition-transform hover:scale-105">
          <div className="text-blue-500 flex items-center text-xs font-medium">
            <Shield className="w-4 h-4 mr-1.5" />
            <span>Secure</span>
          </div>
        </div>
      </div>

      {/* Back to Home Button */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button className="w-full px-3 py-2 flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/30">
          <span className="text-sm">← Back to Home</span>
        </button>
      </div>
    </div>
  );
}

export default ResearcherSidebar;
