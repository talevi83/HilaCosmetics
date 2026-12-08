import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Car,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../data/business';
import { TREATMENTS } from '../../data/treatments';

export const ContactSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatmentInterest, setTreatmentInterest] = useState('');
  const [message, setMessage] = useState('');
  // Israeli Anti-Spam Law (Amendment 40): Marketing consent MUST remain unchecked by default
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorText('');

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setErrorText('אנא הזיני שם מלא תקין.');
      return;
    }

    if (cleanedPhone.length < 9) {
      setErrorText('אנא הזיני מספר טלפון תקין ליצירת קשר.');
      return;
    }

    // TODO: Connect form submission to backend API / CRM webhook
    setSubmitted(true);
  };

  const whatsappSummary = `היי הילה, שמי ${fullName || 'לקוח/ה'} (${phone || ''}). אשמח לתיאום ${
    treatmentInterest || 'ייעוץ וטיפול'
  }.${message ? ` הערה: ${message}` : ''}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-12 sm:py-24 bg-alabaster border-t border-champagne">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-wider text-bronze-dark uppercase">
            קליניקה פרטית ברמת גן
          </span>
          <h2 id="contact-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal mt-2">
            תיאום תור ויצירת קשר
          </h2>
          <p className="text-sm sm:text-base text-graphite mt-3">
            השאירי פרטים ונחזור אלייך בהקדם, או כתבי ישירות בוואטסאפ לתיאום מהיר.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form Card */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-champagne shadow-soft p-5 sm:p-8 text-start">
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-editorial text-2xl font-bold text-charcoal">
                    השאירי פרטים לחזרה אישית
                  </h3>
                  <p className="text-xs text-graphite mt-1">
                    שדות המסומנים ב-* הינם שדות חובה לצורך יצירת קשר.
                  </p>
                </div>

                {errorText && (
                  <div
                    role="alert"
                    className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900"
                  >
                    {errorText}
                  </div>
                )}

                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-charcoal mb-1.5">
                    שם מלא *
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="לדוגמה: נועה כהן"
                    className="w-full rounded-xl border border-champagne bg-alabaster/70 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-graphite/60 focus:border-bronze-dark focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-semibold text-charcoal mb-1.5">
                    טלפון נייד *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="054-000-0000"
                    className="w-full rounded-xl border border-champagne bg-alabaster/70 px-4 py-3 text-base sm:text-sm text-charcoal text-end placeholder:text-graphite/60 focus:border-bronze-dark focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-treatment" className="block text-sm font-semibold text-charcoal mb-1.5">
                    תחום התעניינות (אופציונלי)
                  </label>
                  <select
                    id="contact-treatment"
                    name="treatmentInterest"
                    value={treatmentInterest}
                    onChange={(e) => setTreatmentInterest(e.target.value)}
                    className="w-full rounded-xl border border-champagne bg-alabaster/70 px-4 py-3 text-base sm:text-sm text-charcoal focus:border-bronze-dark focus:bg-white focus:outline-none"
                  >
                    <option value="">בחרי טיפול או ייעוץ כללי</option>
                    {TREATMENTS.map((treatment) => (
                      <option key={treatment.id} value={treatment.title}>
                        {treatment.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-charcoal mb-1.5">
                    הודעה או שאלה (אופציונלי)
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="ספרי בקצרה מה מעסיק את העור שלך או מתי נוח לך לחזור אלייך..."
                    className="w-full rounded-xl border border-champagne bg-alabaster/70 px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-graphite/60 focus:border-bronze-dark focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Unchecked by default per Israeli Anti-Spam Law */}
                <div className="flex items-start gap-3 rounded-xl bg-alabaster p-3.5 border border-champagne/80">
                  <input
                    id="marketing-consent"
                    name="marketingConsent"
                    type="checkbox"
                    checked={marketingConsent}
                    onChange={(e) => setMarketingConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-champagne text-charcoal accent-charcoal shrink-0"
                  />
                  <label htmlFor="marketing-consent" className="text-xs text-graphite leading-relaxed cursor-pointer">
                    אני מאשר/ת לקבל עדכונים, טיפים לטיפוח העור והטבות מהקליניקה (לא חובה, ניתן להסרה בכל עת).
                  </label>
                </div>

                <p className="text-xs text-graphite">
                  שליחת הפנייה כפופה ל
                  <Link to="/privacy-policy" className="text-bronze-dark font-semibold underline ms-1">
                    מדיניות הפרטיות
                  </Link>
                  . המידע משמש ליצירת קשר ותיאום תורים בלבד.
                </p>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm sm:text-base font-semibold text-alabaster hover:bg-bronze-dark transition-colors shadow-sm"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>שליחת פרטים ותיאום חזרה</span>
                </button>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-linen border border-champagne text-bronze-dark">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-2xl font-bold text-charcoal">
                  הפנייה התקבלה בהצלחה!
                </h3>
                <p className="text-sm sm:text-base text-graphite max-w-md mx-auto leading-relaxed">
                  תודה, {fullName}. לתיאום מיידי של מועד נוח ניתן לשלוח את הפרטים כבר עכשיו ישירות בוואטסאפ של הקליניקה.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-alabaster hover:bg-bronze-dark transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>המשך ישירות לוואטסאפ</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setPhone('');
                      setTreatmentInterest('');
                      setMessage('');
                      setMarketingConsent(false);
                    }}
                    className="text-sm font-medium text-bronze-dark hover:underline"
                  >
                    שליחת פנייה נוספת
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Location & Direct Channels Column */}
          <div className="lg:col-span-6 space-y-6 text-start">
            <div className="rounded-3xl bg-white border border-champagne shadow-soft p-5 sm:p-8 space-y-5">
              <h3 className="font-editorial text-2xl font-bold text-charcoal">
                מיקום, שעות פעילות וניווט
              </h3>

              <ul className="space-y-4 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">כתובת הקליניקה</p>
                    <p className="text-graphite break-words">{BUSINESS_INFO.address.full}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Car className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">חניה</p>
                    <p className="text-graphite">{BUSINESS_INFO.parkingNote}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">שעות פעילות</p>
                    <p className="text-graphite">{BUSINESS_INFO.workingHours}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">טלפון ווואטסאפ</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      dir="ltr"
                      className="text-bronze-dark font-semibold hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">דוא״ל</p>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      dir="ltr"
                      className="text-bronze-dark font-semibold hover:underline break-words"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="pt-2 grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                <a
                  href={BUSINESS_INFO.navigation.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-alabaster hover:bg-bronze-dark transition-colors"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>ניווט ב-Waze</span>
                </a>
                <a
                  href={buildWhatsAppUrl(BUSINESS_INFO.defaultWhatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-champagne bg-alabaster px-5 py-2.5 text-sm font-semibold text-charcoal hover:border-bronze transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-bronze-dark" aria-hidden="true" />
                  <span>וואטסאפ ישיר</span>
                </a>
                <a
                  href={BUSINESS_INFO.navigation.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-champagne bg-white px-5 py-2.5 text-sm font-medium text-graphite hover:border-bronze transition-colors"
                >
                  <span>פתיחה ב-Google Maps</span>
                </a>
              </div>
            </div>

            {/* Privacy-friendly Map Container */}
            <div className="rounded-3xl bg-white border border-champagne overflow-hidden shadow-soft">
              {!mapLoaded ? (
                <div className="p-8 bg-linen/70 text-center space-y-3">
                  <MapPin className="h-8 w-8 text-bronze-dark mx-auto" aria-hidden="true" />
                  <p className="font-editorial text-lg font-bold text-charcoal">
                    מפת הגעה – {BUSINESS_INFO.address.short}
                  </p>
                  <p className="text-xs sm:text-sm text-graphite max-w-sm mx-auto">
                    שכונת שיכון המזרחי, מיקוד {BUSINESS_INFO.address.postalCode} • חניה חינם בצמוד לקליניקה.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="inline-flex items-center justify-center rounded-full border border-charcoal/25 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-charcoal hover:border-bronze transition-colors"
                  >
                    הצגת מפה אינטראקטיבית
                  </button>
                </div>
              ) : (
                <iframe
                  title="מפת הגעה לקליניקה של הילה לוי ברמת גן"
                  src={BUSINESS_INFO.navigation.googleMapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
