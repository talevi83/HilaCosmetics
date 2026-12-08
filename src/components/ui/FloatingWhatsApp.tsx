import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';
import { SITE_CONTENT } from '../../content';

export const FloatingWhatsApp: React.FC = () => {
  const url = buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="שליחת הודעת וואטסאפ לקליניקה של הילה לוי"
      className="hidden md:inline-flex fixed bottom-6 end-6 z-40 group items-center gap-2.5 rounded-full bg-charcoal text-alabaster px-4 py-3.5 shadow-editorial border border-bronze/40 hover:bg-bronze-dark transition-all duration-300"
    >
      <MessageCircle className="h-5 w-5 text-alabaster shrink-0" aria-hidden="true" />
      <span className="text-sm font-medium whitespace-nowrap">
        {SITE_CONTENT.floatingCtas.desktopWhatsappLabel}
      </span>
    </a>
  );
};
