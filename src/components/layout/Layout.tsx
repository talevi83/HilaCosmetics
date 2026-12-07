import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingWhatsApp } from '../ui/FloatingWhatsApp';
import { MobileBottomBar } from '../ui/MobileBottomBar';
import { AccessibilityToolbar } from '../ui/AccessibilityToolbar';
import { CookieConsentBanner } from '../ui/CookieConsentBanner';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-charcoal">
      <a href="#main-content" className="skip-link">
        דלג לתוכן הראשי
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <Footer />

      <FloatingWhatsApp />
      <AccessibilityToolbar />
      <MobileBottomBar />
      <CookieConsentBanner />
    </div>
  );
};
