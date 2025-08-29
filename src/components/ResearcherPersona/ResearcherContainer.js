import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import ResearcherDashboard from './ResearcherDashboard';
import MyProjects from './MyProjects';
import NearbyLabs from './NearbyLabs';
import ResearcherSidebar from './ResearcherSidebar';
import ResearcherHeader from './ResearcherHeader';
import Footer from "../Footer";
import MyTeam from './MyTeam';
import Profile from './Profile';
import NewRequest from './NewRequest';
import Settings from './Settings';
import Support from './Support';
import ResearcherNotification from './ResearcherNotification';

function ResearcherContainer() {
  const location = useLocation();
  const [currentView, setCurrentView] = useState(getViewFromPath(location.pathname));
  const [darkMode, setDarkMode] = useState(false);
  const contentAreaRef = useRef(null);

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

  // Update currentView when location changes
  useEffect(() => {
    setCurrentView(getViewFromPath(location.pathname));
  }, [location.pathname]);

  // Scroll to top when view changes
  useEffect(() => {
    const scrollToTop = () => {
      try {
        // Try smooth scroll on content area first
        if (contentAreaRef && contentAreaRef.current) {
          contentAreaRef.current.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
          // Also try immediate scroll as backup
          contentAreaRef.current.scrollTop = 0;
        }
        
        // Fallback to window scroll
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        // Also try immediate scroll as backup
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      } catch (error) {
        // If all else fails, try direct assignment
        if (contentAreaRef && contentAreaRef.current) {
          contentAreaRef.current.scrollTop = 0;
        }
        window.scrollY = 0;
      }
    };

    // Small delay to ensure content is rendered
    const timeoutId = setTimeout(scrollToTop, 100);
    return () => clearTimeout(timeoutId);
  }, [currentView]);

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
    if (path.includes('researcher-dashboard')) return 'dashboard';
    if (path.includes('researcher-projects')) return 'projects';
    if (path.includes('researcher-new-request')) return 'newRequest';
    if (path.includes('researcher-nearby-labs')) return 'nearbyLabs';
    if (path.includes('researcher-my-team')) return 'myTeam';
    if (path.includes('researcher-profile')) return 'profile';
    if (path.includes('researcher-settings')) return 'settings';
    if (path.includes('researcher-support')) return 'support';
    if (path.includes('researcher-notifications')) return 'notifications';
    if (path.includes('researcher-project-detail')) return 'projectDetail';
    return 'dashboard'; // Default view
  }

  // Render the appropriate content based on the current view
  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <ResearcherDashboard darkMode={darkMode} />;
      case 'projects':
        return <MyProjects />;
      case 'nearbyLabs':
        return <NearbyLabs />;
      case 'myTeam':
        return <MyTeam />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      case 'newRequest':
        return <NewRequest />;
      case 'support':
        return <Support />;
      case 'notifications':
        return <ResearcherNotification />;
      // Add other cases as components are developed
      default:
        return <ResearcherDashboard darkMode={darkMode} />;
    }
  };

    return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50/50 via-white to-blue-50/30 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-800/30">
      {/* Sidebar */}
      <ResearcherSidebar currentView={currentView} setCurrentView={setCurrentView} contentAreaRef={contentAreaRef} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header - Only on the right side */}
        <ResearcherHeader darkMode={darkMode} setDarkMode={setDarkMode} setCurrentView={setCurrentView} />
        
        {/* Content Area - Added padding-top for fixed header */}
        <div ref={contentAreaRef} className="flex-1 overflow-auto bg-gradient-to-br from-gray-50/30 to-blue-50/20 dark:from-gray-900/30 dark:to-gray-800/20 pt-16">
          {renderContent()}
        </div>
        
        {/* Footer - Fixed at bottom */}
        <Footer />
      </div>
    </div>
  );
}

export default ResearcherContainer;