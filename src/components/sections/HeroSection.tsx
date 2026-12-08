import React from 'react';
import { motion } from 'framer-motion';
import { Award, Car, FlaskConical, LucideIcon, MapPin, MessageCircle, Sparkles, Star } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';
import { SITE_CONTENT } from '../../content';
import { renderRichText } from '../../utils/formatText';

const TRUST_ICON_MAP: Record<string, LucideIcon> = {
  magazine: Award,
  biofor: FlaskConical,
  parking: Car,
  location: MapPin,
};

export const HeroSection: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting);
  const content = SITE_CONTENT.hero;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-alabaster pt-6 pb-12 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 text-start space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-2xl sm:rounded-full bg-white border border-champagne px-3.5 py-1.5 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-bronze-dark shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium text-bronze-dark">
                {content.badge}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-editorial text-[2rem] leading-[1.18] sm:text-5xl lg:text-[3.5rem] font-bold text-charcoal tracking-tight"
            >
              {content.heading}
            </h1>

            <p className="text-base sm:text-lg text-graphite leading-relaxed max-w-2xl">
              {renderRichText(content.description)}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-charcoal px-6 sm:px-7 py-3.5 sm:py-4 text-base font-semibold text-alabaster hover:bg-bronze-dark transition-colors shadow-soft"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{content.primaryCta}</span>
              </a>
              <a
                href="#treatments"
                className="inline-flex items-center justify-center rounded-full border border-charcoal/25 bg-white px-6 sm:px-7 py-3.5 sm:py-4 text-base font-medium text-charcoal hover:border-bronze hover:bg-linen/50 transition-colors"
              >
                {content.secondaryCta}
              </a>
            </div>

            {/* Social Proof Pill */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-graphite">
              <div className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 text-bronze-dark fill-bronze-dark" aria-hidden="true" />
                <span className="font-semibold text-charcoal">{BUSINESS_INFO.social.googleRating}★</span>
                <span>
                  {content.socialProof.googleLabel} ({BUSINESS_INFO.social.googleReviewsCount}{' '}
                  {content.socialProof.reviewsWord}) • {content.socialProof.easyPrefix}{' '}
                  <strong className="font-semibold text-charcoal">{BUSINESS_INFO.social.easyRating}</strong>{' '}
                  {content.socialProof.easyLabel} ({BUSINESS_INFO.social.easyReviewsCount}{' '}
                  {content.socialProof.reviewsWord})
                </span>
              </div>
              <span className="hidden sm:inline text-champagne" aria-hidden="true">
                |
              </span>
              <span>
                {BUSINESS_INFO.social.instagramFollowers} {content.socialProof.instagramFollowersLabel}
              </span>
              <span className="hidden sm:inline text-champagne" aria-hidden="true">
                |
              </span>
              <span>{content.socialProof.appointmentOnlyLabel}</span>
            </div>
          </motion.div>

          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-[2rem] border border-champagne bg-white p-2.5 shadow-editorial">
                <div className="overflow-hidden rounded-[1.5rem] bg-linen aspect-[4/4.2] sm:aspect-[4/5]">
                  <img
                    src="/images/hero-ambiance.jpg"
                    alt={content.heroImageAlt}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating Editorial Card */}
              <div className="mt-3.5 sm:mt-0 sm:absolute sm:-bottom-5 sm:-start-5 rounded-2xl bg-white/95 backdrop-blur-md border border-champagne px-5 py-3.5 shadow-soft w-full sm:w-auto sm:max-w-[260px]">
                <p dir="ltr" className="font-wordmark text-sm tracking-[0.2em] uppercase text-bronze-dark font-semibold">
                  {BUSINESS_INFO.brandWordmark}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-charcoal mt-0.5">
                  {content.floatingCard.title}
                </p>
                <p className="text-xs text-graphite mt-0.5">
                  {content.floatingCard.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Strip */}
        <div
          aria-label="יתרונות ואמינות הקליניקה"
          className="mt-10 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {content.trustItems.map((item) => {
            const Icon = TRUST_ICON_MAP[item.icon] ?? Sparkles;
            return (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 rounded-2xl bg-white border border-champagne p-3.5 sm:p-5 shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linen border border-champagne text-bronze-dark">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-start">
                  <p className="text-sm font-bold text-charcoal">{item.title}</p>
                  <p className="text-xs text-graphite mt-0.5">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
