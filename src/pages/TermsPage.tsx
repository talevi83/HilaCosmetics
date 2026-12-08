// TODO: Review all legal texts with a licensed Israeli attorney before production launch.
import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, FileText } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export const TermsPage: React.FC = () => {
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
            <FileText className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">תקנון ותנאי שימוש</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal">
            תנאי שימוש וגילוי נאות קוסמטי
          </h1>
          <p className="text-sm text-graphite mt-2">
            עודכן לאחרונה: דצמבר 2026
          </p>
        </div>

        {/* Owner review banner */}
        <div className="rounded-2xl bg-linen border border-bronze/40 p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-charcoal leading-relaxed">
            <strong>הערה לבעלת העסק:</strong> יש לוודא את סעיפי מדיניות הביטולים והגילוי הנאות מול ייעוץ משפטי ישראלי ולהשלים את פרטי התנאים המסחריים של הקליניקה.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-champagne shadow-soft p-5 sm:p-10 space-y-7 text-sm sm:text-base text-graphite leading-relaxed">
          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              1. כללי ושימוש באתר
            </h2>
            <p>
              השימוש באתר האינטרנט של <strong>{BUSINESS_INFO.hebrewName}</strong> ({BUSINESS_INFO.brandWordmark}) כפוף לתנאים המפורטים להלן. גלישה באתר, שימוש במחשבונים או שאלונים והשארת פרטים מהווים הסכמה לתנאים אלה.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              2. הבהרה רפואית וגילוי נאות קוסמטי
            </h2>
            <p>
              כל התכנים באתר, לרבות תיאורי הטיפולים, תוצאות שאלון ההתאמה, המלצות כלליות לטיפוח והנחיות לפני/אחרי טיפול, נועדו למטרות מידע והכוונה כללית בלבד.
            </p>
            <p className="font-semibold text-charcoal">
              הטיפולים המבוצעים בקליניקה הינם טיפולים קוסמטיים ואסתטיים ואינם מהווים ייעוץ רפואי, אבחנה רפואית או תחליף לטיפול על ידי רופא עור מוסמך.
            </p>
            <p>
              תוצאות הטיפול משתנות ממטופל למטופל ותלויות במצב העור האינדיבידואלי, בגורמים פיזיולוגיים והורמונליים ובשמירה על הנחיות הטיפול הביתי.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              3. תיאום וביטול תורים
            </h2>
            <p>
              הקליניקה פועלת במתכונת של קבלה אישית בתיאום מראש בלבד בכתובת {BUSINESS_INFO.address.short}. במידת הצורך לשינוי או ביטול תור, יש להודיע לפחות [להשלמה: למשל 24 שעות מראש] באמצעות שיחה או הודעת וואטסאפ לטלפון{' '}
              <span dir="ltr" className="font-medium text-charcoal">{BUSINESS_INFO.phoneDisplay}</span>.
            </p>
            <p className="text-xs text-graphite">
              [להשלמה: פירוט מדיניות דמי ביטול או איחור מעבר לזמן המוגדר, בהתאם לחוק הגנת הצרכן].
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              4. קניין רוחני
            </h2>
            <p>
              כל זכויות היוצרים והקניין הרוחני באתר, לרבות עיצוב, טקסטים, לוגו (<span dir="ltr">{BUSINESS_INFO.brandWordmark}</span>), צילומים, תכנים ותכנים גרפיים, שייכים ל<strong>{BUSINESS_INFO.hebrewName}</strong> ואין להעתיקם, לשכפלם או להשתמש בהם ללא אישור מראש ובכתב.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-bold text-charcoal">
              5. סמכות שיפוט ודין חל
            </h2>
            <p>
              על תנאי שימוש אלה יחולו דיני מדינת ישראל בלבד, וסמכות השיפוט הבלעדית בכל מחלוקת תהא נתונה לבתי המשפט המוסמכים במחוז תל אביב והמרכז.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
};
