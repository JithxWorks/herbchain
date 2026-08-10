import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { PassportPage } from './pages/PassportPage';
import { TracePage } from './pages/TracePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LimitationsPage } from './pages/LimitationsPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { DemoPage } from './pages/DemoPage';
import { LoginPage } from './pages/LoginPage';
import { SettingsPage } from './pages/SettingsPage';

// Seller / Producer Portal
import { SellerDashboard } from './pages/seller/SellerDashboard';
import { SellerInventory } from './pages/seller/SellerInventory';
import { SellerTraceability } from './pages/seller/SellerTraceability';
import { SellerAnalytics } from './pages/seller/SellerAnalytics';
import { SellerAIInsights } from './pages/seller/SellerAIInsights';

// Receiver / Customer Portal
import { ReceiverDashboard } from './pages/receiver/ReceiverDashboard';
import { ReceiverOrders } from './pages/receiver/ReceiverOrders';
import { ReceiverDeliveries } from './pages/receiver/ReceiverDeliveries';
import { ReceiverRecommendations } from './pages/receiver/ReceiverRecommendations';
import { ReceiverProfile } from './pages/receiver/ReceiverProfile';
import { ReceiverSupport } from './pages/receiver/ReceiverSupport';

// Regulatory Auditor Portal
import { AuditDashboard } from './pages/audit/AuditDashboard';

export function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/verify/:batchId" element={<PassportPage />} />
        <Route path="/trace" element={<TracePage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/limitations" element={<LimitationsPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<LoginPage />} />
        <Route path="/settings" element={<SettingsPage />} />

        {/* Seller / Producer Portal Routes */}
        <Route path="/seller" element={<SellerDashboard />} />
        <Route path="/seller/inventory" element={<SellerInventory />} />
        <Route path="/seller/traceability" element={<SellerTraceability />} />
        <Route path="/seller/analytics" element={<SellerAnalytics />} />
        <Route path="/seller/ai-insights" element={<SellerAIInsights />} />
        <Route path="/seller/settings" element={<SettingsPage />} />
        <Route path="/seller/help" element={<ReceiverSupport />} />

        {/* Receiver / Customer Portal Routes */}
        <Route path="/receiver" element={<ReceiverDashboard />} />
        <Route path="/receiver/orders" element={<ReceiverOrders />} />
        <Route path="/receiver/deliveries" element={<ReceiverDeliveries />} />
        <Route path="/receiver/recommendations" element={<ReceiverRecommendations />} />
        <Route path="/receiver/profile" element={<ReceiverProfile />} />
        <Route path="/receiver/support" element={<ReceiverSupport />} />
        <Route path="/receiver/settings" element={<SettingsPage />} />

        {/* Audit Portal Route */}
        <Route path="/audit" element={<AuditDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
