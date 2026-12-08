import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';

const NAV_LINKS = [
  { label: 'אודות', hash: '#about' },
  { label: 'טיפולים', hash: '#treatments' },
  { label: 'לפני ואחרי', hash: '#before-after' },
  { label: 'המלצות', hash: '#testimonials' },
  { label: 'שאלות נפוצות', hash: '#faq' },
  { label: 'צור קשר', hash: '#contact' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleCloseDrawer = () => {
    setMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const handleNavLinkClick = (hash: string) => {
    setMobileMenuOpen(false);
    if (location.pathname === '/' && location.hash === hash) {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const primaryWhatsAppUrl = buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-alabaster/95 backdrop-blur-md border-champagne shadow-sm'
          : 'bg-alabaster/85 backdrop-blur-sm border-champagne/60'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-3 sm:gap-4">
          <Link
            to="/"
            className="min-w-0 shrink rounded-lg focus-visible:outline-none"
            aria-label="הילה לוי קוסמטיקה מתקדמת - חזרה לעמוד הבית"
          >
            <BrandLogo variant="header" />
          </Link>

          <nav aria-label="ניווט ראשי" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.hash}
                to={`/${item.hash}`}
                className="text-[15px] font-medium text-charcoal/85 hover:text-bronze-dark transition-colors py-1 relative after:absolute after:bottom-0 after:inset-x-0 after:h-[1px] after:bg-bronze after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-graphite hover:text-charcoal px-3 py-2 rounded-full transition-colors"
              aria-label={`התקשרי לקליניקה ${BUSINESS_INFO.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 text-bronze-dark" aria-hidden="true" />
              <span dir="ltr">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={primaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-medium text-alabaster hover:bg-bronze-dark transition-colors shadow-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>לתיאום ייעוץ / תור</span>
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne bg-white text-charcoal hover:border-bronze transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'סגירת תפריט ניווט' : 'פתיחת תפריט ניווט'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer rendered in portal outside backdrop-filter header */}
      {mobileMenuOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="lg:hidden fixed inset-0 z-[60] flex justify-start">
            <div
              className="fixed inset-0 bg-charcoal/50 backdrop-blur-[2px]"
              aria-hidden="true"
              onClick={handleCloseDrawer}
            />
            <div
              id="mobile-navigation-drawer"
              className="relative z-10 w-[min(86vw,360px)] max-w-full h-[100dvh] bg-alabaster border-e border-champagne shadow-2xl flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="תפריט ניווט במובייל"
            >
              <div className="shrink-0 flex items-center justify-between gap-3 px-5 h-16 sm:h-20 border-b border-champagne bg-alabaster">
                <BrandLogo variant="header" showHebrewSubtitle={false} />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleCloseDrawer}
                  aria-label="סגירת תפריט ניווט"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne bg-white text-charcoal hover:border-bronze transition-colors"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-2">
                <nav aria-label="קישורי ניווט במובייל" className="flex flex-col divide-y divide-champagne">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.hash}
                      to={`/${item.hash}`}
                      onClick={() => handleNavLinkClick(item.hash)}
                      className="min-h-[48px] py-3.5 text-base sm:text-lg font-medium text-charcoal hover:text-bronze-dark transition-colors flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <span className="text-bronze-dark text-sm" aria-hidden="true">
                        ←
                      </span>
                    </Link>
                  ))}
                  <Link
                    to="/health-declaration"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[48px] py-3.5 text-base font-medium text-graphite hover:text-bronze-dark transition-colors flex items-center justify-between"
                  >
                    <span>הצהרת בריאות (בקרוב)</span>
                  </Link>
                </nav>
              </div>

              <div className="shrink-0 border-t border-champagne bg-linen/60 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-2.5">
                <a
                  href={primaryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm sm:text-base font-medium text-alabaster hover:bg-bronze-dark transition-colors"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>לתיאום ייעוץ / תור בוואטסאפ</span>
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full border border-charcoal/30 bg-white px-5 py-2.5 text-sm sm:text-base font-medium text-charcoal hover:border-bronze transition-colors"
                >
                  <Phone className="h-4 w-4 text-bronze-dark shrink-0" aria-hidden="true" />
                  <span dir="ltr">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <p className="text-center text-xs text-graphite pt-1">
                  {BUSINESS_INFO.address.short} • {BUSINESS_INFO.parkingNote}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
};
