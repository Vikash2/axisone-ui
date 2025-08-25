import React, { useState, useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

const DarkModeToggle = ({ className = '', onThemeChange }) => {
  const [theme, setTheme] = useState('system');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if we have the old 'darkMode' boolean setting and convert it
    const savedDarkMode = localStorage.getItem('darkMode');
    const savedTheme = localStorage.getItem('theme');
    
    let initialTheme = 'system';
    if (savedTheme) {
      initialTheme = savedTheme;
    } else if (savedDarkMode !== null) {
      // Convert old boolean setting to new theme setting
      initialTheme = savedDarkMode === 'true' ? 'dark' : 'light';
      localStorage.setItem('theme', initialTheme);
      localStorage.removeItem('darkMode'); // Clean up old setting
    }
    
    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  const applyTheme = (newTheme) => {
    const root = document.documentElement;
    
    if (newTheme === 'dark') {
      root.classList.add('dark');
      if (onThemeChange) onThemeChange(true);
    } else if (newTheme === 'light') {
      root.classList.remove('dark');
      if (onThemeChange) onThemeChange(false);
    } else {
      // System preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        root.classList.add('dark');
        if (onThemeChange) onThemeChange(true);
      } else {
        root.classList.remove('dark');
        if (onThemeChange) onThemeChange(false);
      }
    }
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Also update the 'darkMode' key for compatibility with other components
    if (newTheme === 'dark') {
      localStorage.setItem('darkMode', 'true');
    } else if (newTheme === 'light') {
      localStorage.setItem('darkMode', 'false');
    } else {
      // For system, determine based on system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      localStorage.setItem('darkMode', prefersDark.toString());
    }
    
    applyTheme(newTheme);
    setIsOpen(false);
  };

  const getCurrentIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="w-5 h-5" />;
      case 'dark':
        return <Moon className="w-5 h-5" />;
      default:
        return <Monitor className="w-5 h-5" />;
    }
  };

  const themeOptions = [
    { key: 'light', label: 'Light', icon: Sun },
    { key: 'dark', label: 'Dark', icon: Moon },
    { key: 'system', label: 'System', icon: Monitor },
  ];

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${className.includes('w-full') ? 'w-full justify-start' : ''} flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50`}
        aria-label="Toggle theme"
      >
        <div className="flex-shrink-0">
          {getCurrentIcon()}
        </div>
        {className.includes('w-full') && (
          <span className="font-medium text-sm">Theme</span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-[0_20px_60px_-12px_rgba(0,0,0,0.25)] dark:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.5)] z-50 overflow-hidden">
            <div className="p-2">
              {themeOptions.map((option) => {
                const Icon = option.icon;
                const isActive = theme === option.key;
                
                return (
                  <button
                    key={option.key}
                    onClick={() => handleThemeChange(option.key)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-sm'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${
                      isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'
                    }`} />
                    <span className="font-medium text-sm">{option.label}</span>
                    {isActive && (
                      <div className="ml-auto w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DarkModeToggle;
