// TODO: Review all legal texts with a licensed Israeli attorney before production launch.
import React from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, ArrowRight, Phone, MapPin, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export const AccessibilityPage: React.FC = () => {
  return (
    <article className="py-12 sm:py-16 bg-alabaster">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-start space-y-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-bronze-dark hover:underline mb-4"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span>חזרה לעמוד הראשי</span>
          </Link>
          <div className="flex items-center gap-2.5 text-bronze-dark mb-2">
            <Accessibility className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">ת״י 5568 • WCAG 2.1 AA</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal">
            הצהרת נגישות
          </h1>
          <p className="text-sm text-graphite mt-2">
            עודכנה לאחרונה: דצמבר 2026
          </p>
        </div>

        {/* Owner review banner */}
        <div className="rounded-2xl bg-linen border border-bronze/40 p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-charcoal leading-relaxed">
            <strong>הערה לבעלת העסק:</strong> יש להשלים את הפרטים המסומנים ב-[להשלמה] בנוגע להנגשה הפיזית של הבניין ולאשר את הנוסח הסופי מול ייעוץ משפטי/נגישות טרם העלאה לאוויר.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-champagne shadow-soft p-5 sm:p-10 space-y-7 text-sm sm:text-base text-graphite leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              מחויבות הקליניקה לנגישות
            </h2>
            <p>
              ב<strong>{BUSINESS_INFO.hebrewName}</strong> אנו רואים חשיבות עליונה במתן שירות שוויוני, מכבד ונגיש לכלל המטופלים והגולשים, ובכלל זה אנשים עם מוגבלות. האתר הותאם בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), תשע״ג-2013, ולתקן הישראלי ת״י 5568 המבוסס על הנחיות WCAG 2.1 ברמה AA.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              התאמות הנגישות באתר האינטרנט
            </h2>
            <ul className="list-disc ps-5 space-y-1.5">
              <li>מבנה סמנטי מלא של HTML5 (כותרות היררכיות, אזורי תוכן, תפריטים וטפסים נגישים).</li>
              <li>תמיכה מלאה בניווט מקלדת בלבד (Tab, Shift+Tab, Enter, Escape) כולל קישור ייעודי &quot;דלג לתוכן הראשי&quot;.</li>
              <li>מסגרות מיקוד (Focus Rings) ברורות ובולטות לכל רכיב אינטראקטיבי.</li>
              <li>תוויות ARIA בעברית לרכיבים דינמיים כגון חלונות פירוט, לשוניות סינון, קרוסלת המלצות וסרגל השוואה.</li>
              <li>
                יחס ניגודיות גבוה בין טקסט לרקע העומד בדרישות התקן, וכיבוד הגדרת הפחתת תנועה של מערכת ההפעלה (<span dir="ltr">prefers-reduced-motion</span>).
              </li>
              <li>כלי נגישות מובנה באתר (לחיצה על כפתור הנגישות בפינת המסך) להגדלת גופן, הפעלת ניגודיות גבוהה, הדגשת קישורים ועצירת אנימציות.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              הסדרי נגישות פיזיים בקליניקה
            </h2>
            <p className="flex items-center gap-2 font-medium text-charcoal">
              <MapPin className="h-4 w-4 text-bronze-dark shrink-0" aria-hidden="true" />
              <span>כתובת הקליניקה: {BUSINESS_INFO.address.full}</span>
            </p>
            <ul className="list-disc ps-5 space-y-1.5">
              <li>
                <strong>חניה:</strong> חניה בכחול לבן זמינה בסמוך לקליניקה. [להשלמה: לציין אם קיימת חניית נכים מסומנת ומרחק מהכניסה].
              </li>
              <li>
                <strong>דרך הגעה וכניסה לבניין:</strong> [להשלמה: לציין האם הכניסה מישורית / כוללת רמפה / קיימות מדרגות ורוחב פתח כניסה].
              </li>
              <li>
                <strong>מעלית וקומה:</strong> [להשלמה: לציין מספר קומה, קיום מעלית ומידותיה].
              </li>
              <li>
                <strong>שירותי נכים:</strong> [להשלמה: לציין האם קיימים שירותים מונגשים בקומה/בקליניקה].
              </li>
              <li>
                <strong>התאמות שירות אישיות:</strong> הקליניקה פועלת בתיאום מראש באווירה פרטית ושקטה. ניתן לתאם מראש סיוע בהגעה והתאמות תקשורת (וואטסאפ, התכתבות כתובה או שיחה).
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              פרטי רכזת הנגישות ופנייה בנושא נגישות
            </h2>
            <p>
              אנו ממשיכים לפעול לשיפור הנגישות באתר ובקליניקה. אם נתקלתם בקושי בגלישה או זקוקים להתאמה מיוחדת לפני הגעה לקליניקה, נשמח לעמוד לרשותכם:
            </p>
            <div className="rounded-2xl bg-alabaster border border-champagne p-4 space-y-1.5">
              <p><strong>רכזת נגישות:</strong> {BUSINESS_INFO.ownerName}</p>
              <p className="flex flex-wrap items-center gap-2">
                <Phone className="h-4 w-4 text-bronze-dark" aria-hidden="true" />
                <span>טלפון ווואטסאפ:</span>
                <a href={BUSINESS_INFO.phoneHref} dir="ltr" className="font-semibold text-bronze-dark hover:underline">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <strong>דוא״ל לפניות נגישות:</strong>
                <a href={BUSINESS_INFO.emailHref} dir="ltr" className="font-semibold text-bronze-dark hover:underline">
                  {BUSINESS_INFO.email}
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};
