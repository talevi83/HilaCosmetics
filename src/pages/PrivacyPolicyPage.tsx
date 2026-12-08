// TODO: Review all legal texts with a licensed Israeli attorney before production launch.
import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export const PrivacyPolicyPage: React.FC = () => {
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
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              חוק הגנת הפרטיות (כולל תיקון 13)
            </span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal">
            מדיניות פרטיות
          </h1>
          <p className="text-sm text-graphite mt-2">
            עודכנה לאחרונה: דצמבר 2026
          </p>
        </div>

        {/* Owner review banner */}
        <div className="rounded-2xl bg-linen border border-bronze/40 p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-charcoal leading-relaxed">
            <strong>הערה לבעלת העסק:</strong> מסמך זה הוא תבנית עבודה המותאמת לעקרונות חוק הגנת הפרטיות ותיקון 13. יש לאשר אותו עם עורך דין ישראלי ולהשלים רשימת ספקי שירות בפועל לפני העלאה לייצור.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-champagne shadow-soft p-5 sm:p-10 space-y-7 text-sm sm:text-base text-graphite leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              1. בעלת השליטה במאגר המידע ופרטי קשר
            </h2>
            <p>
              מדיניות פרטיות זו מסדירה את אופן איסוף המידע האישי, השימוש בו ושמירתו באתר האינטרנט של <strong>{BUSINESS_INFO.hebrewName}</strong> בבעלות {BUSINESS_INFO.ownerName}, כתובת: {BUSINESS_INFO.address.full}, טלפון:{' '}
              <span dir="ltr" className="font-medium text-charcoal">{BUSINESS_INFO.phoneDisplay}</span>.
            </p>
            <p>
              לכל שאלה או בקשה בנושא פרטיות ניתן לפנות בטלפון של הקליניקה או בדוא״ל:{' '}
              <a href={BUSINESS_INFO.emailHref} dir="ltr" className="font-semibold text-bronze-dark hover:underline">
                {BUSINESS_INFO.email}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              2. איזה מידע אנו אוספים ומסירת מידע מרצון
            </h2>
            <p>
              בעת מילוי טופס יצירת קשר באתר נאספים הפרטים הבאים: שם מלא (שדה חובה לצורך פנייה אישית), מספר טלפון (שדה חובה לצורך חזרה ותיאום), תחום טיפול מבוקש והודעה חופשית (שדות רשות), וכן בחירה מפורשת (אופציונלית, שאינה מסומנת כברירת מחדל) לקבלת עדכונים שיווקיים.
            </p>
            <p>
              אינך מחויב/ת על פי חוק למסור מידע זה, ומסירתו נעשית מרצונך החופשי. יחד עם זאת, ללא מסירת שם וטלפון לא נוכל לחזור אליך לצורך תיאום ייעוץ או תור.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              3. מטרות השימוש במידע והבסיס החוקי
            </h2>
            <ul className="list-disc ps-5 space-y-1.5">
              <li>יצירת קשר חוזר, מענה לשאלות, מתן ייעוץ ראשוני ותיאום תורים בקליניקה.</li>
              <li>שליחת עדכונים, טיפים או הטבות רק אם נתת לכך הסכמה אקטיבית ומפורשת בהתאם לחוק התקשורת (תיקון 40).</li>
              <li>תפעול תקין של האתר, אבטחת מידע ושמירת העדפות נגישות מקומיות בדפדפן.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              4. מידע רפואי והצהרת בריאות (מניעת איסוף לא מאובטח)
            </h2>
            <p>
              אתר זה אינו אוסף ואינו שומר מידע רפואי רגיש בדפדפן המשתמש (<span dir="ltr">localStorage</span>) או בטפסי יצירת קשר רגילים. יש להימנע מהזנת מידע רפואי רגיש בשדה ההודעה החופשית. הצהרת בריאות דיגיטלית עתידית (שלב 2) תוטמע אך ורק באמצעות מערכת ייעודית ומאובטחת המותאמת לרגולציית אבטחת מידע.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              5. העברת מידע לצדדים שלישיים ועוגיות (Cookies)
            </h2>
            <p>
              אנו לא מוכרים ולא משכירים מידע אישי לצדדים שלישיים. מידע עשוי להיות מעובד על ידי ספקי תשתית טכנית (כגון שירותי אחסון אתר, שירות טפסים/CRM לכשיחובר, או ממשקי ניווט והודעות כגון WhatsApp ו-Google Maps בעת לחיצה יזומה שלך).
            </p>
            <p>
              האתר משתמש באחסון מקומי חיוני בדפדפן לצורך שמירת העדפות נגישות ואישור הודעת העוגיות בלבד.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              6. שמירת מידע, אבטחה וזכויותיך על פי חוק
            </h2>
            <p>
              המידע נשמר לתקופה הנדרשת בלבד לצורך מתן השירות, ניהול הקשר השוטף ועמידה בדרישות הדין. אנו מיישמים אמצעי אבטחה מקובלים (כגון הצפנת תעבורה HTTPS) כדי להגן על הפרטיות.
            </p>
            <p>
              בהתאם לחוק הגנת הפרטיות, התשמ״א-1981 (ותיקון 13), עומדת לך הזכות לעיין במידע הנוגע אליך המוחזק אצלנו, לבקש את תיקונו אם אינו מדויק, לבקש את מחיקתו (בכפוף לחובות שמירה חוקיות), וכן להסיר את עצמך בכל עת מרשימת דיוור שיווקי באמצעות פנייה חוזרת או הודעת וואטסאפ למספר{' '}
              <span dir="ltr" className="font-medium text-charcoal">{BUSINESS_INFO.phoneDisplay}</span>.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
};
