import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

const COOKIE_STORAGE_KEY = 'hila_levi_cookie_consent_v1';

export const CookieConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const savePreference = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="הודעת שימוש בעוגיות"
      className="fixed bottom-[calc(8rem+env(safe-area-inset-bottom))] md:bottom-5 inset-x-3 sm:inset-x-4 md:mx-auto md:max-w-xl z-[45] rounded-2xl bg-white/95 backdrop-blur-md border border-champagne shadow-editorial p-3 sm:p-5"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-start gap-2.5 sm:gap-3">
          <Cookie className="h-5 w-5 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-graphite leading-relaxed">
            אתר זה עושה שימוש בעוגיות חיוניות לצורך תפעול תקין, שמירת העדפות נגישות ושיפור חוויית הגלישה. למידע נוסף עיינו ב
            <Link to="/privacy-policy" className="text-bronze-dark font-semibold underline ms-1">
              מדיניות הפרטיות
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 w-full sm:w-auto shrink-0">
          <button
            type="button"
            onClick={() => savePreference('essential')}
            className="min-h-[38px] rounded-full border border-champagne bg-alabaster px-3.5 py-2 text-xs font-medium text-charcoal hover:border-bronze transition-colors"
          >
            הכרחיים בלבד
          </button>
          <button
            type="button"
            onClick={() => savePreference('accepted')}
            className="min-h-[38px] rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-alabaster hover:bg-bronze-dark transition-colors"
          >
            אישור
          </button>
          <button
            type="button"
            onClick={() => savePreference('essential')}
            className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center p-1.5 text-graphite hover:text-charcoal rounded-full"
            aria-label="סגירת הודעת עוגיות"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
};
