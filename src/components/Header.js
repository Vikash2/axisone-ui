import React, { useEffect } from 'react';
import { Sun, Moon, Microscope } from 'lucide-react';

function Header({ darkMode, toggleDarkMode }) {
  // Apply theme class to document when component mounts or darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-white/10 dark:border-slate-700/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg relative group hover:scale-105 transition-transform duration-300">
              <div className="absolute inset-0 bg-blue-500 rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
              <Microscope className="w-6 h-6 text-white relative z-10" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">AxisOne</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 -mt-1">Research Platform</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {["Home", "About", "Contact"].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors font-medium relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle Button with Apple-inspired design - fixed centering */}
            <button
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden group border border-slate-200/50 dark:border-slate-700/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 dark:from-blue-500/10 dark:to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Simple Sun/Moon Icon without complex transitions */}
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600 dark:text-blue-400" />
              )}
            </button>
            
            {/* Sign In Button with glassmorphism */}
            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 relative overflow-hidden group">
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative z-10">Sign In</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
