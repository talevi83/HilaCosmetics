import React from 'react';
import { motion } from 'framer-motion';
import { Award, Car, FlaskConical, MapPin, MessageCircle, Sparkles, Star } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';

const TRUST_ITEMS = [
  {
    icon: Award,
    title: 'פורסם במגזין לאישה',
    subtitle: 'בשיתוף BIOFOR ישראל',
  },
  {
    icon: FlaskConical,
    title: 'עבודה עם תכשירי BIOFOR',
    subtitle: 'אבחון עור מדעי ופורמולות פעילות',
  },
  {
    icon: Car,
    title: 'חניה חינם בקליניקה',
    subtitle: 'הגעה נוחה וללא דאגות',
  },
  {
    icon: MapPin,
    title: 'קליניקה פרטית ברמת גן',
    subtitle: 'אצ"ל 2, שכונת שיכון המזרחי',
  },
];

export const HeroSection: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting);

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
                מומחית לפתרון בעיות עור • אקנה ופוסט-אקנה • לנשים וגברים
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-editorial text-[2rem] leading-[1.18] sm:text-5xl lg:text-[3.5rem] font-bold text-charcoal tracking-tight"
            >
              עור נקי, בריא וזוהר – בהתאמה אישית ומדויקת
            </h1>

            <p className="text-base sm:text-lg text-graphite leading-relaxed max-w-2xl">
              בקליניקה הפרטית של <strong className="font-semibold text-charcoal">הילה לוי</strong> ברמת גן, כל טיפול מתחיל באבחון קליני מעמיק ושילוב פרוטוקולים פעילים מבית <strong className="font-semibold text-charcoal">BIOFOR</strong>. ליווי אישי, רוגע מוחלט ותוצאות ניכרות כבר מהטיפול הראשון.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-charcoal px-6 sm:px-7 py-3.5 sm:py-4 text-base font-semibold text-alabaster hover:bg-bronze-dark transition-colors shadow-soft"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>לתיאום ייעוץ ותור בוואטסאפ</span>
              </a>
              <a
                href="#treatments"
                className="inline-flex items-center justify-center rounded-full border border-charcoal/25 bg-white px-6 sm:px-7 py-3.5 sm:py-4 text-base font-medium text-charcoal hover:border-bronze hover:bg-linen/50 transition-colors"
              >
                לצפייה בתפריט הטיפולים
              </a>
            </div>

            {/* Social Proof Pill */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-graphite">
              <div className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 text-bronze-dark fill-bronze-dark" aria-hidden="true" />
                <span className="font-semibold text-charcoal">{BUSINESS_INFO.social.googleRating}★</span>
                <span>
                  בגוגל ({BUSINESS_INFO.social.googleReviewsCount} ביקורות) • ציון{' '}
                  <strong className="font-semibold text-charcoal">{BUSINESS_INFO.social.easyRating}</strong> באיזי (
                  {BUSINESS_INFO.social.easyReviewsCount} ביקורות)
                </span>
              </div>
              <span className="hidden sm:inline text-champagne" aria-hidden="true">
                |
              </span>
              <span>{BUSINESS_INFO.social.instagramFollowers} עוקבות ועוקבים באינסטגרם</span>
              <span className="hidden sm:inline text-champagne" aria-hidden="true">
                |
              </span>
              <span>קבלה בתיאום מראש בלבד</span>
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
                    alt="אווירת קליניקה נקייה ורגועה – תכשירי טיפוח קליניים על אבן טרוורטין בגווני שמנת וברונזה"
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
                  אבחון אישי לפני כל טיפול
                </p>
                <p className="text-xs text-graphite mt-0.5">
                  אצ&quot;ל 2, רמת גן • חניה חינם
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
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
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
