// Phase 2 Readiness: Secure Digital Health Declaration Placeholder
// SECURITY NOTICE: Do NOT store any medical/health data in localStorage, sessionStorage, or unencrypted client state.
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

const UPCOMING_FIELDS_PREVIEW = [
  'פרטי זיהוי בסיסיים ותיאום מועד הטיפול',
  'רגישויות ידועות לחומרים פעילים, תרופות או אלרגיות',
  'שימוש עדכני בתרופות מרשם (לדוגמה: איזוטרטינואין / רואקוטן, אנטיביוטיקה או רטינואידים)',
  'מצב בריאותי רלוונטי (היריון, הנקה, מחלות עור פעילות או פרוצדורות אחרונות)',
  'אישור הסכמה מדעת לטיפול הקוסמטי וחתימה דיגיטלית מאובטחת',
];

export const HealthDeclarationPage: React.FC = () => {
  return (
    <article className="py-12 sm:py-16 bg-alabaster">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-start space-y-8">
        <div>
          <div className="mb-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-bronze-dark hover:underline"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span>חזרה לעמוד הראשי</span>
            </Link>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-champagne px-3.5 py-1 text-xs font-semibold text-bronze-dark mb-3">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>שלב 2 • תשתית מאובטחת בהקמה</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal">
            הצהרת בריאות דיגיטלית לפני טיפול
          </h1>
          <p className="text-sm sm:text-base text-graphite mt-2 leading-relaxed">
            כחלק מהמחויבות של <strong>{BUSINESS_INFO.hebrewName}</strong> לבטיחות העור ולדיסקרטיות מלאה, עמוד זה מיועד למערכת הצהרת הבריאות הדיגיטלית המאובטחת של הקליניקה.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-champagne shadow-soft p-5 sm:p-10 space-y-6">
          <div className="flex items-start gap-3 sm:gap-4 rounded-2xl bg-linen/70 border border-champagne p-4 sm:p-5">
            <ShieldCheck className="h-6 w-6 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="font-editorial text-xl font-bold text-charcoal">
                מילוי הצהרת בריאות מתבצע כיום בתיאום ישיר מול הילה
              </h2>
              <p className="text-sm text-graphite leading-relaxed">
                מטעמי אבטחת מידע ושמירה קפדנית על פרטיות המידע הרפואי שלך, אין למלא נתונים רפואיים בטפסים פתוחים באתר. לפני תורך הראשון תישלח אלייך הצהרת בריאות ייעודית או שהאבחון והתשאול יושלמו יחד עם הילה בקליניקה.
              </p>
            </div>
          </div>

          <section aria-label="נושאים שייכללו בהצהרת הבריאות המאובטחת">
            <h2 className="font-editorial text-xl font-bold text-charcoal mb-3 flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-bronze-dark" aria-hidden="true" />
              <span>מה תכלול הצהרת הבריאות הדיגיטלית?</span>
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-graphite">
              {UPCOMING_FIELDS_PREVIEW.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-bronze-dark shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="pt-4 border-t border-champagne flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={buildWhatsAppUrl('היי הילה, אשמח לקבל קישור למילוי הצהרת בריאות לפני התור שלי.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-alabaster hover:bg-bronze-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>פנייה להילה בוואטסאפ לפני תור</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center rounded-full border border-champagne bg-alabaster px-6 py-3.5 text-sm font-semibold text-charcoal hover:border-bronze transition-colors"
            >
              <span>שיחה לקליניקה:</span>
              <span dir="ltr" className="ms-1.5">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
