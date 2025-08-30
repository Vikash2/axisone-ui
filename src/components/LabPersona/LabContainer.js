import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setCurrentView, setDarkMode, toggleDarkMode } from '../../redux/slices/labPersonaSlice';
import LabDashboard from './LabDashboard';
import MyProjects from './MyProjects';
import LabDocuments from './LabDocuments';
import LabAnalytics from './LabAnalytics';
import LabSidebar from './LabSidebar';
import LabHeader from './LabHeader';
import Footer from "../Footer";
import MyTeam from './MyTeam';
import Profile from './Profile';
import ProjectRequests from './ProjectRequests';
import Settings from './Settings';
import Support from './Support';
import LabNotification from './LabNotification';

function LabContainer() {
  const location = useLocation();
  const dispatch = useDispatch();
  const contentAreaRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Get state from Redux
  const currentView = useSelector(state => state.labPersona.currentView);
  const darkMode = useSelector(state => state.labPersona.darkMode);

  // Initialize dark mode based on user preference or system preference
  useEffect(() => {
    // First check if user has a preference in localStorage
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedDarkMode !== null) {
      // Use saved preference if available
      dispatch(setDarkMode(savedDarkMode === 'true'));
    } else {
      // Otherwise check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      dispatch(setDarkMode(prefersDark));
      localStorage.setItem('darkMode', prefersDark);
    }
    
    // Listen for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      // Only update if user hasn't set a manual preference
      if (localStorage.getItem('darkMode') === null) {
        dispatch(setDarkMode(e.matches));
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
    const newView = getViewFromPath(location.pathname);
    dispatch(setCurrentView(newView));
  }, [location.pathname, dispatch]);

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
  const handleToggleDarkMode = () => {
    // Add transition class for smooth theme change
    document.documentElement.classList.add('theme-transition');
    
    // Toggle dark mode using Redux
    dispatch(toggleDarkMode());
    
    // Remove transition class after transition completes
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 300);
  };

  function getViewFromPath(path) {
    if (path === '/' || path.includes('lab-dashboard')) return 'dashboard';
    if (path.includes('lab-projects')) return 'projects';
    if (path.includes('lab-project-requests')) return 'projectRequests';
    if (path.includes('lab-documents')) return 'documents';
    if (path.includes('lab-analytics')) return 'analytics';
    if (path.includes('lab-my-team')) return 'myTeam';
    if (path.includes('lab-profile')) return 'profile';
    if (path.includes('lab-settings')) return 'settings';
    if (path.includes('lab-support')) return 'support';
    if (path.includes('lab-notifications')) return 'notifications';
    if (path.includes('lab-project-detail')) return 'projectDetail';
    return 'dashboard'; // Default view
  }

  // Render the appropriate content based on the current view
  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <LabDashboard darkMode={darkMode} />;
      case 'projects':
        return <MyProjects />;
      case 'documents':
        return <LabDocuments />;
      case 'analytics':
        return <LabAnalytics />;
      case 'myTeam':
        return <MyTeam />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      case 'projectRequests':
        return <ProjectRequests />;
      case 'support':
        return <Support />;
      case 'notifications':
        return <LabNotification />;
      // Add other cases as components are developed
      default:
        return <LabDashboard darkMode={darkMode} />;
    }
  };

    return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50/50 via-white to-blue-50/30 dark:from-gray-900/50 dark:via-gray-900 dark:to-gray-800/30">
      {/* Sidebar - Hidden on mobile, shown on desktop */}
      <LabSidebar 
        currentView={currentView} 
        dispatch={dispatch} 
        contentAreaRef={contentAreaRef}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* Header */}
        <LabHeader 
          darkMode={darkMode} 
          toggleDarkMode={handleToggleDarkMode} 
          dispatch={dispatch}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />
        
        {/* Content Area - Responsive padding */}
        <div ref={contentAreaRef} className="flex-1 overflow-auto bg-gradient-to-br from-gray-50/30 to-blue-50/20 dark:from-gray-900/30 dark:to-gray-800/20 pt-16 lg:pt-20">
          <div className="px-4 sm:px-6 lg:px-8">
            {renderContent()}
          </div>
        </div>
        
        {/* Footer - Hidden on mobile, shown on desktop */}
        <div className="hidden lg:block">
          <Footer />
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

export default LabContainer;
