import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Lazy load components for better performance
const LabContainer = lazy(() => import("./components/LabPersona/LabContainer"));

// For now, we'll create placeholder components for routes
// These will be replaced with actual components as they are developed
const PlaceholderComponent = () => <div className="p-8 text-center">Page Under Construction</div>;

// Lazy load with fallback to placeholder for routes not yet implemented
const LabsList = lazy(() => Promise.resolve({ default: PlaceholderComponent }));
const ForgotPassword = lazy(() => Promise.resolve({ default: PlaceholderComponent }));
const TermsAndConditions = lazy(() => Promise.resolve({ default: PlaceholderComponent }));
const PrivacyPolicy = lazy(() => Promise.resolve({ default: PlaceholderComponent }));

const RoutingComponent = () => {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen">
        <div className="animate-pulse text-blue-600 font-medium">Loading...</div>
      </div>
    }>
      <Router>
        <Routes>
          {/* Authentication Routes */}
          <Route path="/login" element={<PlaceholderComponent />} />
          <Route path="/forget-password" element={<ForgotPassword />} />

          {/* Static/Legal Pages */}
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Public Routes */}
          <Route path="/" element={<LabContainer />} />
          <Route path="/labs" element={<LabsList />} />
          
          {/* Lab Dashboard Routes - Each tab has its own route */}
          <Route path="/lab-dashboard" element={<LabContainer />} />
          <Route path="/lab-projects" element={<LabContainer />} />
          <Route path="/lab-project-requests" element={<LabContainer />} />
          <Route path="/lab-documents" element={<LabContainer />} />
          <Route path="/lab-analytics" element={<LabContainer />} />
          <Route path="/lab-my-team" element={<LabContainer />} />
          <Route path="/lab-profile" element={<LabContainer />} />
          <Route path="/lab-support" element={<LabContainer />} />
          <Route path="/lab-help" element={<LabContainer />} />
          <Route path="/lab-project-detail" element={<LabContainer />} />
          <Route path="/lab-settings" element={<LabContainer />} />
          <Route path="/lab-notifications" element={<LabContainer />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/lab-dashboard" replace />} />
        </Routes>
      </Router>
    </Suspense>
  );
};

export default RoutingComponent;