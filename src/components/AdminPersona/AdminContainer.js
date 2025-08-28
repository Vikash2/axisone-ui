import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';
import AdminPanel from './AdminPanel';
import Footer from "../Footer";

function AdminContainer() {
  const location = useLocation();
  const [currentView, setCurrentView] = useState(getViewFromPath(location.pathname));
  const [darkMode, setDarkMode] = useState(false);

  // Initialize dark mode based on user preference or system preference
  useEffect(() => {
    // First check if user has a preference in localStorage
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedDarkMode !== null) {
      // Use saved preference if available
      setDarkMode(savedDarkMode === 'true');
    } else {
      // Otherwise check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setDarkMode(prefersDark);
      localStorage.setItem('darkMode', prefersDark);
    }
    
    // Listen for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      // Only update if user hasn't set a manual preference
      if (localStorage.getItem('darkMode') === null) {
        setDarkMode(e.matches);
      }
    };
    
    // Add listener with modern API
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    }
    
    // Cleanup
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      }
    };
  }, []);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // Toggle dark mode with smooth transition
  const toggleDarkMode = () => {
    // Add transition class for smooth theme change
    document.documentElement.classList.add('theme-transition');
    
    // Toggle dark mode
    setDarkMode(!darkMode);
    
    // Remove transition class after transition completes
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 300);
  };

  function getViewFromPath(path) {
    if (path.includes('admin-dashboard')) return 'dashboard';
    if (path.includes('admin-panel')) return 'adminPanel';
    if (path.includes('admin-security')) return 'security';
    if (path.includes('admin-users')) return 'users';
    if (path.includes('admin-labs')) return 'labs';
    if (path.includes('admin-analytics')) return 'analytics';
    if (path.includes('admin-settings')) return 'settings';
    return 'dashboard'; // Default view
  }

  // Update current view when location changes
  useEffect(() => {
    setCurrentView(getViewFromPath(location.pathname));
  }, [location.pathname]);

  // Render the appropriate content based on the current view
  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <AdminDashboard darkMode={darkMode} setDarkMode={setDarkMode} />;
      case 'adminPanel':
        return <AdminPanel darkMode={darkMode} setDarkMode={setDarkMode} />;
      case 'security':
        return <AdminDashboard darkMode={darkMode} setDarkMode={setDarkMode} />;
      case 'users':
        return <AdminDashboard darkMode={darkMode} setDarkMode={setDarkMode} />;
      case 'labs':
        return <AdminDashboard darkMode={darkMode} setDarkMode={setDarkMode} />;
      case 'analytics':
        return <AdminDashboard darkMode={darkMode} setDarkMode={setDarkMode} />;
      case 'settings':
        return <AdminDashboard darkMode={darkMode} setDarkMode={setDarkMode} />;
      // Add other cases as components are developed
      default:
        return <AdminDashboard darkMode={darkMode} setDarkMode={setDarkMode} />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Admin Dashboard with integrated sidebar and header */}
      {renderContent()}
    </div>
  );
}

export default AdminContainer;
