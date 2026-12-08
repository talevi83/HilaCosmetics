import React from 'react';
import { Award, CheckCircle2, HeartHandshake, LucideIcon, ShieldCheck, Users } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/business';
import { SITE_CONTENT } from '../../content';
import { renderRichText } from '../../utils/formatText';

const VALUE_ICON_MAP: Record<string, LucideIcon> = {
  'personal-care': HeartHandshake,
  transparency: ShieldCheck,
  everyone: Users,
};

export const AboutSection: React.FC = () => {
  const content = SITE_CONTENT.about;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-12 sm:py-24 bg-white border-y border-champagne">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-[2rem] border border-champagne bg-alabaster p-2.5 shadow-editorial">
              <div className="overflow-hidden rounded-[1.5rem] bg-linen aspect-square">
                <img
                  src="/images/hila-portrait.jpg"
                  alt={content.portraitAlt}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-alabaster border border-champagne p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:gap-4">
              <div className="text-start min-w-0">
                <p className="text-xs font-semibold text-bronze-dark">{content.founderCard.role}</p>
                <p className="font-editorial text-lg font-bold text-charcoal">{content.founderCard.name}</p>
                <p className="text-xs text-graphite">
                  {content.founderCard.subtitle}
                </p>
              </div>
              <img
                src="/images/clinic-ambiance.jpg"
                alt={content.clinicImageAlt}
                className="h-14 w-20 sm:h-16 sm:w-24 rounded-xl object-cover border border-champagne shrink-0"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 text-start space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-alabaster border border-champagne px-4 py-1.5">
              <Award className="h-4 w-4 text-bronze-dark" aria-hidden="true" />
              <span className="text-xs font-semibold text-charcoal">
                {content.badge}
              </span>
            </div>

            <h2 id="about-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
              {content.heading}
            </h2>

            <div className="space-y-4 text-base text-graphite leading-relaxed">
              {content.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{renderRichText(paragraph)}</p>
              ))}
            </div>

            <ul className="space-y-2.5 pt-1">
              {content.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal">
                  <CheckCircle2 className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              {content.values.map((value) => {
                const Icon = VALUE_ICON_MAP[value.icon] ?? CheckCircle2;
                return (
                  <div key={value.title} className="rounded-2xl bg-alabaster border border-champagne p-4">
                    <Icon className="h-5 w-5 text-bronze-dark mb-2" aria-hidden="true" />
                    <p className="text-sm font-bold text-charcoal">{value.title}</p>
                    <p className="text-xs text-graphite mt-0.5">{value.subtitle}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl(content.ctaWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-alabaster hover:bg-bronze-dark transition-colors"
              >
                {content.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
