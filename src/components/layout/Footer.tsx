import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, Star, Car, Clock } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-alabaster border-t border-bronze/25 pb-[calc(8.5rem+env(safe-area-inset-bottom))] md:pb-12 pt-12 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo variant="footer" />
            <p className="text-sm leading-relaxed text-champagne/85">
              קליניקה פרטית ברמת גן המתמחה בפתרון בעיות עור, טיפולי אקנה פעיל, שיקום צלקות פוסט-אקנה ואבחון מקצועי בשילוב תכשירי BIOFOR. לנשים וגברים.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-alabaster hover:border-bronze hover:text-bronze transition-colors"
                aria-label="אינסטגרם הילה לוי קוסמטיקה מתקדמת"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>אינסטגרם ({BUSINESS_INFO.social.instagramFollowers})</span>
              </a>
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-alabaster hover:border-bronze hover:text-bronze transition-colors"
              >
                <span>פייסבוק</span>
              </a>
              <a
                href={BUSINESS_INFO.social.easy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-alabaster hover:border-bronze hover:text-bronze transition-colors"
              >
                <Star className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                <span>איזי ({BUSINESS_INFO.social.easyReviewsCount} ביקורות)</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="font-editorial text-lg text-alabaster mb-4">ניווט מהיר</h2>
            <ul className="space-y-2.5 text-sm text-champagne/85">
              <li>
                <Link to="/#about" className="hover:text-bronze transition-colors">
                  אודות הקליניקה והילה
                </Link>
              </li>
              <li>
                <Link to="/#finder" className="hover:text-bronze transition-colors">
                  שאלון התאמת טיפול
                </Link>
              </li>
              <li>
                <Link to="/#treatments" className="hover:text-bronze transition-colors">
                  תפריט טיפולים
                </Link>
              </li>
              <li>
                <Link to="/#before-after" className="hover:text-bronze transition-colors">
                  תוצאות לפני ואחרי
                </Link>
              </li>
              <li>
                <Link to="/#testimonials" className="hover:text-bronze transition-colors">
                  המלצות מטופלים
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-bronze transition-colors">
                  שאלות נפוצות
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinic Info Column */}
          <div>
            <h2 className="font-editorial text-lg text-alabaster mb-4">פרטי הגעה ותיאום</h2>
            <ul className="space-y-3 text-sm text-champagne/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-bronze shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Car className="h-4 w-4 text-bronze shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.parkingNote}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-bronze shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.workingHours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-bronze shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  dir="ltr"
                  className="hover:text-bronze transition-colors font-medium"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-bronze shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.emailHref}
                  dir="ltr"
                  className="hover:text-bronze transition-colors font-medium"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-alabaster text-charcoal px-4 py-2 text-xs font-semibold hover:bg-champagne transition-colors"
                >
                  תיאום תור מהיר בוואטסאפ
                </a>
              </li>
            </ul>
          </div>

          {/* Compliance & Phase 2 Column */}
          <div>
            <h2 className="font-editorial text-lg text-alabaster mb-4">מידע משפטי ושירות</h2>
            <ul className="space-y-2.5 text-sm text-champagne/85">
              <li>
                <Link to="/accessibility" className="hover:text-bronze transition-colors">
                  הצהרת נגישות
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-bronze transition-colors">
                  מדיניות פרטיות
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-bronze transition-colors">
                  תנאי שימוש וגילוי נאות
                </Link>
              </li>
              <li>
                <Link to="/health-declaration" className="hover:text-bronze transition-colors">
                  טופס הצהרת בריאות (שלב 2)
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-champagne/70">
              הטיפולים בקליניקה הינם טיפולים קוסמטיים ואסתטיים מתקדמים ואינם מהווים תחליף לייעוץ או טיפול רפואי.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-champagne/70 text-center sm:text-start">
          <p>
            © {currentYear} {BUSINESS_INFO.hebrewName} ({BUSINESS_INFO.brandWordmark}). כל הזכויות שמורות.
          </p>
          <p>קליניקה פרטית ברמת גן • טיפולי אקנה ופוסט-אקנה בהתאמה אישית</p>
        </div>
      </div>
    </footer>
  );
};
