import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { Layout } from './components/layout/Layout';
import { ScrollManager } from './components/layout/ScrollManager';
import { HomePage } from './pages/HomePage';
import { AccessibilityPage } from './pages/AccessibilityPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { HealthDeclarationPage } from './pages/HealthDeclarationPage';

const AppRoutes: React.FC = () => {
  const { effectiveReduceMotion } = useAccessibility();

  return (
    <MotionConfig reducedMotion={effectiveReduceMotion ? 'always' : 'user'}>
      <BrowserRouter>
        <ScrollManager />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/health-declaration" element={<HealthDeclarationPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
};

export function App() {
  return (
    <AccessibilityProvider>
      <AppRoutes />
    </AccessibilityProvider>
  );
}

export default App;
