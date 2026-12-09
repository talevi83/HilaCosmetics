import React, { useState } from 'react';
import { ArrowLeft, Clock, MessageCircle } from 'lucide-react';
import { TREATMENTS, TREATMENT_CATEGORIES } from '../../data/treatments';
import { buildWhatsAppUrl } from '../../data/business';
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

        <p className="mt-8 text-center text-xs sm:text-sm text-graphite">
          {content.pricingNote}
        </p>
      </div>
    </section>
  );
};
