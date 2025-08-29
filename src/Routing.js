import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Lazy load components for better performance
const HomeScreen = lazy(() => import("./components/HomeScreen"));
const SignIn = lazy(() => import("./components/SignIn"));
const ResearcherContainer = lazy(() => import("./components/ResearcherPersona/ResearcherContainer"));
const AdminContainer = lazy(() => import("./components/AdminPersona/AdminContainer"));
const SecurityCompliance = lazy(() => import("./components/AdminPersona/SecurityCompliance"));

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
          <Route path="/login" element={<SignIn />} />
          <Route path="/forget-password" element={<ForgotPassword />} />

          {/* Static/Legal Pages */}
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Public Routes */}
          <Route path="/" element={<HomeScreen />} />
          <Route path="/labs" element={<LabsList />} />
          
          {/* Researcher Dashboard Routes - Each tab has its own route */}
          <Route path="/researcher-dashboard" element={<ResearcherContainer />} />
          <Route path="/researcher-projects" element={<ResearcherContainer />} />
          <Route path="/researcher-new-request" element={<ResearcherContainer />} />
          <Route path="/researcher-nearby-labs" element={<ResearcherContainer />} />
          <Route path="/researcher-my-team" element={<ResearcherContainer />} />
          <Route path="/researcher-profile" element={<ResearcherContainer />} />
          <Route path="/researcher-support" element={<ResearcherContainer />} />
          <Route path="/researcher-help" element={<ResearcherContainer />} />
          <Route path="/researcher-project-detail" element={<ResearcherContainer />} />
          <Route path="/researcher-settings" element={<ResearcherContainer />} />
          <Route path="/researcher-notifications" element={<ResearcherContainer />} />

          {/* Admin Dashboard Routes - Each section has its own route */}
          <Route path="/admin-dashboard" element={<AdminContainer />} />
          <Route path="/admin-panel" element={<AdminContainer />} />
          <Route path="/admin-security" element={<AdminContainer />} />
          <Route path="/admin-users" element={<AdminContainer />} />
          <Route path="/admin-labs" element={<AdminContainer />} />
          <Route path="/admin-analytics" element={<AdminContainer />} />
          <Route path="/admin-settings" element={<AdminContainer />} />

          {/* Security & Compliance Routes */}
          <Route path="/security-compliance" element={<SecurityCompliance />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </Suspense>
  );
};

export default RoutingComponent;