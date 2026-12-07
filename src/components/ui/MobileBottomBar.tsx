import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';

export const MobileBottomBar: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting);

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-alabaster/95 backdrop-blur-md border-t border-champagne px-3 py-2.5 shadow-[0_-8px_24px_rgba(28,26,25,0.08)]"
      role="region"
      aria-label="סרגל יצירת קשר מהיר במובייל"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal text-alabaster py-3 px-3 text-sm font-semibold shadow-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>וואטסאפ לייעוץ</span>
        </a>
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-charcoal/25 text-charcoal py-3 px-3 text-sm font-semibold"
        >
          <Phone className="h-4 w-4 text-bronze-dark shrink-0" aria-hidden="true" />
          <span>חיוג לקליניקה</span>
        </a>
      </div>
    </div>
  );
};
