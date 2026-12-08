import React, { useState } from 'react';
import {
  Car,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';
import { SITE_CONTENT } from '../../content';

export const ContactSection: React.FC = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  const content = SITE_CONTENT.contact;
  const { whatsappCard, locationCard, mapCard } = content;

  const mapSubtitle = mapCard.subtitleTemplate
    .replace('{neighborhood}', BUSINESS_INFO.address.neighborhood)
    .replace('{postalCode}', BUSINESS_INFO.address.postalCode)
    .replace('{parkingNote}', BUSINESS_INFO.parkingNote);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-12 sm:py-24 bg-alabaster border-t border-champagne">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-wider text-bronze-dark uppercase">
            {content.eyebrow}
          </span>
          <h2 id="contact-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal mt-2">
            {content.heading}
          </h2>
          <p className="text-sm sm:text-base text-graphite mt-3">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct WhatsApp Card */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-champagne shadow-soft p-6 sm:p-8 text-start flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-linen border border-champagne text-bronze-dark flex items-center justify-center">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal">
                  {whatsappCard.title}
                </h3>
                <p className="text-sm sm:text-base text-graphite mt-2 leading-relaxed">
                  {whatsappCard.description}
                </p>
              </div>

              <ul className="space-y-3 pt-2">
                {whatsappCard.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal">
                    <CheckCircle2 className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-champagne space-y-3">
              <a
                href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-charcoal px-6 py-3.5 text-sm sm:text-base font-semibold text-alabaster hover:bg-bronze-dark transition-colors shadow-sm"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{whatsappCard.ctaLabel}</span>
              </a>
              <p className="text-xs text-graphite text-center">
                {whatsappCard.note}
              </p>
            </div>
          </div>

          {/* Location & Direct Channels Column */}
          <div className="lg:col-span-6 space-y-6 text-start">
            <div className="rounded-3xl bg-white border border-champagne shadow-soft p-5 sm:p-8 space-y-5">
              <h3 className="font-editorial text-2xl font-bold text-charcoal">
                {locationCard.title}
              </h3>

              <ul className="space-y-4 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">{locationCard.addressLabel}</p>
                    <p className="text-graphite break-words">{BUSINESS_INFO.address.full}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Car className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">{locationCard.parkingLabel}</p>
                    <p className="text-graphite">{BUSINESS_INFO.parkingNote}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">{locationCard.hoursLabel}</p>
                    <p className="text-graphite">{BUSINESS_INFO.workingHours}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">{locationCard.phoneLabel}</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      dir="ltr"
                      className="text-bronze-dark font-semibold hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">{locationCard.emailLabel}</p>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      dir="ltr"
                      className="text-bronze-dark font-semibold hover:underline break-words"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="pt-2 grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                <a
                  href={BUSINESS_INFO.navigation.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-alabaster hover:bg-bronze-dark transition-colors"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>{locationCard.wazeButton}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-champagne bg-alabaster px-5 py-2.5 text-sm font-semibold text-charcoal hover:border-bronze transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-bronze-dark" aria-hidden="true" />
                  <span>{locationCard.whatsappButton}</span>
                </a>
                <a
                  href={BUSINESS_INFO.navigation.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-champagne bg-white px-5 py-2.5 text-sm font-medium text-graphite hover:border-bronze transition-colors"
                >
                  <span>{locationCard.googleMapsButton}</span>
                </a>
              </div>
            </div>

            {/* Privacy-friendly Map Container */}
            <div className="rounded-3xl bg-white border border-champagne overflow-hidden shadow-soft">
              {!mapLoaded ? (
                <div className="p-8 bg-linen/70 text-center space-y-3">
                  <MapPin className="h-8 w-8 text-bronze-dark mx-auto" aria-hidden="true" />
                  <p className="font-editorial text-lg font-bold text-charcoal">
                    {mapCard.titlePrefix} {BUSINESS_INFO.address.short}
                  </p>
                  <p className="text-xs sm:text-sm text-graphite max-w-sm mx-auto">
                    {mapSubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="inline-flex items-center justify-center rounded-full border border-charcoal/25 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-charcoal hover:border-bronze transition-colors"
                  >
                    {mapCard.showMapButton}
                  </button>
                </div>
              ) : (
                <iframe
                  title="מפת הגעה לקליניקה של הילה לוי ברמת גן"
                  src={BUSINESS_INFO.navigation.googleMapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
