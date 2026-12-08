import React from 'react';
import { Award, CheckCircle2, HeartHandshake, ShieldCheck, Users } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/business';

const HIGHLIGHTS = [
  'אבחון קליני יסודי ומדויק לפני תחילת כל תהליך טיפולי',
  'עבודה עם פורמולות פעילות של BIOFOR המותאמות אישית למצב העור',
  'ליווי צמוד גם בין הטיפולים להתאמת השגרה הביתית',
  'קליניקה פרטית, שקטה ודיסקרטית לנשים וגברים כאחד',
];

export const AboutSection: React.FC = () => {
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
                  alt="הילה לוי – מייסדת ומטפלת בקליניקה הילה לוי קוסמטיקה מתקדמת ברמת גן"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-alabaster border border-champagne p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:gap-4">
              <div className="text-start min-w-0">
                <p className="text-xs font-semibold text-bronze-dark">המייסדת והמטפלת</p>
                <p className="font-editorial text-lg font-bold text-charcoal">הילה לוי</p>
                <p className="text-xs text-graphite">
                  מומחית לפתרון בעיות עור • קליניקה פרטית ברמת גן
                </p>
              </div>
              <img
                src="/images/clinic-ambiance.jpg"
                alt="חדר הטיפולים הפרטי והרגוע בקליניקה של הילה לוי ברמת גן"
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
                פורסם במגזין לאישה בשיתוף BIOFOR ישראל
              </span>
            </div>

            <h2 id="about-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
              קוסמטיקה מתקדמת שמתחילה בהקשבה, באבחון מדויק ובאמון מלא
            </h2>

            <div className="space-y-4 text-base text-graphite leading-relaxed">
              <p>
                התמודדות עם אקנה פעיל, צלקות פוסט-אקנה או עור שאיבד מהאיזון שלו משפיעה הרבה מעבר למראה החיצוני — היא נוגעת ישירות לביטחון העצמי ולתחושת הנוחות היומיומית. בקליניקה הפרטית שלי ברמת גן יצרתי מרחב שקט, מקצועי ולא שיפוטי שבו כל מטופל ומטופלת מקבלים יחס אישי ואחד על אחד.
              </p>
              <p>
                הגישה שלי משלבת ידע קליני מעמיק באבחון העור, עבודה מבוקרת ומדויקת עם תכשירי <strong className="font-semibold text-charcoal">BIOFOR</strong>, וסבלנות אמיתית לפרטים הקטנים. במקום פתרונות קסם זמניים, אנחנו בונים ביחד תהליך ברור — בקליניקה ובבית — שמביא לתוצאות יציבות כבר מהטיפול הראשון.
              </p>
            </div>

            <ul className="space-y-2.5 pt-1">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-charcoal">
                  <CheckCircle2 className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="rounded-2xl bg-alabaster border border-champagne p-4">
                <HeartHandshake className="h-5 w-5 text-bronze-dark mb-2" aria-hidden="true" />
                <p className="text-sm font-bold text-charcoal">ליווי אישי</p>
                <p className="text-xs text-graphite mt-0.5">זמינות ומעקב בין הטיפולים</p>
              </div>
              <div className="rounded-2xl bg-alabaster border border-champagne p-4">
                <ShieldCheck className="h-5 w-5 text-bronze-dark mb-2" aria-hidden="true" />
                <p className="text-sm font-bold text-charcoal">שקיפות מלאה</p>
                <p className="text-xs text-graphite mt-0.5">הסבר ברור על כל שלב</p>
              </div>
              <div className="rounded-2xl bg-alabaster border border-champagne p-4">
                <Users className="h-5 w-5 text-bronze-dark mb-2" aria-hidden="true" />
                <p className="text-sm font-bold text-charcoal">לנשים וגברים</p>
                <p className="text-xs text-graphite mt-0.5">התאמה מלאה לכל סוג עור</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl('היי הילה, קראתי עלייך באתר ואשמח לתאם שיחת ייעוץ או אבחון עור בקליניקה.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-alabaster hover:bg-bronze-dark transition-colors"
              >
                לשיחת ייעוץ אישית עם הילה
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
