import React, { useEffect, useRef, useState } from 'react';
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
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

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
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            to="/"
            className="shrink-0 rounded-lg focus-visible:outline-none"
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
            className="lg:hidden inline-flex items-center justify-center rounded-full border border-champagne bg-white p-2.5 text-charcoal hover:border-bronze transition-colors"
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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-0 top-20 z-40 bg-alabaster border-t border-champagne overflow-y-auto px-6 py-8 flex flex-col justify-between"
          role="dialog"
          aria-modal="true"
          aria-label="תפריט ניווט במובייל"
        >
          <nav aria-label="קישורי ניווט במובייל" className="flex flex-col divide-y divide-champagne">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.hash}
                to={`/${item.hash}`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-4 text-lg font-medium text-charcoal hover:text-bronze-dark transition-colors flex items-center justify-between"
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
              className="py-4 text-base font-medium text-graphite hover:text-bronze-dark transition-colors"
            >
              הצהרת בריאות (בקרוב)
            </Link>
          </nav>

          <div className="pt-8 pb-24 space-y-3">
            <a
              href={primaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-base font-medium text-alabaster"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>לתיאום ייעוץ / תור בוואטסאפ</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-charcoal/30 bg-white px-6 py-3 text-base font-medium text-charcoal"
            >
              <Phone className="h-4 w-4 text-bronze-dark" aria-hidden="true" />
              <span dir="ltr">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <p className="text-center text-xs text-graphite pt-2">
              {BUSINESS_INFO.address.short} • {BUSINESS_INFO.parkingNote}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
