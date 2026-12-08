import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';
import { SITE_CONTENT } from '../../content';

export const MobileBottomBar: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting);
  const { mobileWhatsappLabel, mobileCallLabel } = SITE_CONTENT.floatingCtas;

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-alabaster/95 backdrop-blur-md border-t border-champagne px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(28,26,25,0.08)]"
      role="region"
      aria-label="סרגל יצירת קשר מהיר במובייל"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-charcoal text-alabaster py-2.5 px-3 text-xs sm:text-sm font-semibold shadow-sm whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{mobileWhatsappLabel}</span>
        </a>
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white border border-charcoal/25 text-charcoal py-2.5 px-3 text-xs sm:text-sm font-semibold whitespace-nowrap"
        >
          <Phone className="h-4 w-4 text-bronze-dark shrink-0" aria-hidden="true" />
          <span>{mobileCallLabel}</span>
        </a>
      </div>
    </div>
  );
};
