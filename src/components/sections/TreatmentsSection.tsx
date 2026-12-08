import React, { useState } from 'react';
import { ArrowLeft, Clock, MessageCircle } from 'lucide-react';
import { PRICE_LIST_GROUPS, TREATMENTS, TREATMENT_CATEGORIES } from '../../data/treatments';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';
import { SITE_CONTENT } from '../../content';
import { Treatment, TreatmentCategory } from '../../types';

interface TreatmentsSectionProps {
  onSelectTreatment: (treatment: Treatment) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({ onSelectTreatment }) => {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');

  const filteredTreatments =
    activeCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  const content = SITE_CONTENT.treatments;
  const { priceList } = content;

  const findTreatmentById = (id?: string) =>
    id ? TREATMENTS.find((item) => item.id === id) : undefined;

  return (
    <section id="treatments" aria-labelledby="treatments-heading" className="py-12 sm:py-24 bg-alabaster">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl text-start">
            <span className="text-xs font-semibold tracking-wider text-bronze-dark uppercase">
              {content.eyebrow}
            </span>
            <h2 id="treatments-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal mt-2">
              {content.heading}
            </h2>
            <p className="text-sm sm:text-base text-graphite mt-3 leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="סינון טיפולים לפי קטגוריה"
            className="flex flex-wrap gap-2"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                    active
                      ? 'bg-charcoal text-alabaster border-charcoal'
                      : 'bg-white text-charcoal border-champagne hover:border-bronze'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTreatments.map((treatment) => (
            <article
              key={treatment.id}
              className="group rounded-3xl bg-white border border-champagne p-5 sm:p-7 shadow-soft hover:border-bronze transition-all flex flex-col justify-between text-start"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center rounded-full bg-linen border border-champagne px-3 py-1 text-xs font-medium text-bronze-dark">
                    {treatment.categoryLabel}
                  </span>
                  {treatment.badge && (
                    <span className="text-xs font-semibold text-charcoal bg-alabaster border border-champagne px-2.5 py-1 rounded-full">
                      {treatment.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-editorial text-2xl font-bold text-charcoal mb-2">
                  {treatment.title}
                </h3>
                <p className="text-sm font-medium text-bronze-dark mb-3">{treatment.subtitle}</p>
                <p className="text-sm text-graphite leading-relaxed mb-5">
                  {treatment.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-champagne space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-graphite">
                    <Clock className="h-3.5 w-3.5 text-bronze-dark" aria-hidden="true" />
                    <span>
                      {content.durationPrefix} {treatment.duration}
                    </span>
                  </div>
                  {treatment.price && (
                    <span className="font-editorial text-xl font-bold text-charcoal whitespace-nowrap">
                      {treatment.price}
                    </span>
                  )}
                </div>
                {treatment.priceNote && (
                  <p className="-mt-2 text-xs font-medium text-bronze-dark">
                    {treatment.priceNote}
                  </p>
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-alabaster border border-champagne px-4 py-2.5 text-xs sm:text-sm font-semibold text-charcoal hover:border-charcoal transition-colors"
                  >
                    <span>{content.detailsButton}</span>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(treatment.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`לתיאום ${treatment.title} בוואטסאפ`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-charcoal text-alabaster hover:bg-bronze-dark transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Editorial Price List Block */}
        <div
          id="pricing"
          aria-labelledby="pricing-heading"
          className="mt-12 sm:mt-16 scroll-mt-24 rounded-3xl bg-white border border-champagne shadow-editorial p-6 sm:p-10 text-start"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-champagne">
            <div>
              <span className="text-xs font-semibold tracking-wider text-bronze-dark uppercase">
                {priceList.eyebrow}
              </span>
              <h3
                id="pricing-heading"
                className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal mt-1.5"
              >
                {priceList.heading}
              </h3>
              <p className="text-sm text-graphite mt-2">{priceList.subtitle}</p>
            </div>
            <a
              href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-alabaster hover:bg-bronze-dark transition-colors self-start md:self-auto"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{priceList.ctaLabel}</span>
            </a>
          </div>

          <div className="divide-y divide-champagne">
            {PRICE_LIST_GROUPS.map((group) => (
              <div key={group.id} className="py-6 sm:py-8 first:pt-6 last:pb-2">
                <h4 className="font-editorial text-xl font-bold text-bronze-dark mb-4">
                  {group.title}
                </h4>

                <div className="space-y-4">
                  {group.items.map((item) => {
                    const matchedTreatment = findTreatmentById(item.treatmentId);
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-alabaster/70 border border-champagne/80 p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <p className="font-editorial text-lg sm:text-xl font-bold text-charcoal">
                              {item.title}
                            </p>
                            {matchedTreatment && (
                              <button
                                type="button"
                                onClick={() => onSelectTreatment(matchedTreatment)}
                                className="inline-flex items-center gap-1 rounded-full bg-white border border-champagne px-3 py-1 text-xs font-semibold text-bronze-dark hover:border-bronze transition-colors"
                              >
                                <span>{priceList.detailsLinkLabel}</span>
                                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                          <span className="font-editorial text-xl sm:text-2xl font-bold text-charcoal whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>

                        {item.details && item.details.length > 0 && (
                          <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm text-graphite">
                            {item.details.map((detail) => (
                              <li key={detail} className="flex items-center gap-1.5">
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-bronze-dark shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.secondaryPrice && item.secondaryPriceLabel && (
                          <div className="mt-3 pt-2.5 border-t border-champagne/70 flex items-baseline justify-between gap-4 text-sm">
                            <span className="text-graphite font-medium">
                              {item.secondaryPriceLabel}
                            </span>
                            <span className="font-editorial text-lg font-bold text-bronze-dark whitespace-nowrap">
                              {item.secondaryPrice}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 pt-4 border-t border-champagne text-xs sm:text-sm text-graphite">
            {priceList.footerNote}
          </p>
        </div>
      </div>
    </section>
  );
};
