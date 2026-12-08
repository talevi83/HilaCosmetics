import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import { BUSINESS_INFO } from '../../data/business';
import { SITE_CONTENT } from '../../content';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (TESTIMONIALS.length === 0) return null;

  const safeIndex = activeIndex < TESTIMONIALS.length ? activeIndex : 0;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[safeIndex];
  const content = SITE_CONTENT.testimonials;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-12 sm:py-24 bg-linen/70 border-y border-champagne"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="text-start max-w-xl">
            <span className="text-xs font-semibold tracking-wider text-bronze-dark uppercase">
              {content.eyebrow}
            </span>
            <h2 id="testimonials-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal mt-2">
              {content.heading}
            </h2>
            <p className="text-sm sm:text-base text-graphite mt-2">
              {content.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={BUSINESS_INFO.social.easy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-champagne px-4 py-2 text-xs sm:text-sm font-medium text-charcoal hover:border-bronze transition-colors"
            >
              <Star className="h-3.5 w-3.5 text-bronze-dark fill-bronze-dark" aria-hidden="true" />
              <span>
                {content.easyBadgePrefix} {BUSINESS_INFO.social.easyRating} {content.easyBadgeSuffix} (
                {BUSINESS_INFO.social.easyReviewsCount} {content.reviewsWord})
              </span>
              <ExternalLink className="h-3 w-3 text-graphite" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-champagne px-4 py-2 text-xs sm:text-sm font-medium text-charcoal hover:border-bronze transition-colors"
            >
              <Instagram className="h-3.5 w-3.5 text-bronze-dark" aria-hidden="true" />
              <span>{content.instagramCta}</span>
            </a>
          </div>
        </div>

        {/* Active Testimonial Carousel Card */}
        <div
          className="rounded-3xl bg-white border border-champagne shadow-editorial p-5 sm:p-10 lg:p-12"
          aria-live="polite"
        >
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-linen border border-champagne text-bronze-dark shrink-0">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-1" aria-label="דירוג חמישה כוכבים">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 text-bronze-dark fill-bronze-dark"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          <blockquote className="font-editorial text-lg sm:text-2xl lg:text-[1.65rem] text-charcoal leading-relaxed mb-6 sm:mb-8 min-h-0 sm:min-h-[110px]">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-champagne">
            <div className="text-start">
              <p className="text-base font-bold text-charcoal">{current.author}</p>
              <p className="text-xs sm:text-sm text-bronze-dark font-medium">
                {current.treatmentTag} • {current.source}
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4">
              <div className="flex items-center gap-1" role="tablist" aria-label="בחירת המלצה">
                {TESTIMONIALS.map((item, idx) => {
                  const selected = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`הצג המלצה של ${item.author}`}
                      onClick={() => setActiveIndex(idx)}
                      className="inline-flex h-8 px-1 items-center justify-center"
                    >
                      <span
                        className={`block h-2.5 rounded-full transition-all ${
                          selected ? 'w-7 bg-charcoal' : 'w-2.5 bg-champagne hover:bg-bronze'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="המלצה קודמת"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne bg-alabaster text-charcoal hover:border-bronze transition-colors"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="המלצה הבאה"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne bg-alabaster text-charcoal hover:border-bronze transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
