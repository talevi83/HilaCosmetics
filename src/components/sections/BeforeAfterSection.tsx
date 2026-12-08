import React from 'react';
import { Info } from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../../data/beforeAfter';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';

export const BeforeAfterSection: React.FC = () => {
  return (
    <section id="before-after" aria-labelledby="before-after-heading" className="py-12 sm:py-24 bg-alabaster">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-wider text-bronze-dark uppercase">
            גלריית תהליכים ותוצאות
          </span>
          <h2 id="before-after-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal mt-2">
            לפני ואחרי בקליניקה
          </h2>
          <p className="text-sm sm:text-base text-graphite mt-3 leading-relaxed">
            התרשמי מתוצאות אמיתיות מהקליניקה – גררי את הסמן ימינה ושמאלה להשוואת לפני ואחרי בטיפולי הפנים.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
          {BEFORE_AFTER_CASES.map((item) => (
            <div
              key={item.id}
              className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.34rem)] flex"
            >
              <BeforeAfterSlider item={item} />
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-white border border-champagne p-4 max-w-3xl mx-auto flex items-start gap-3 text-start">
          <Info className="h-4 w-4 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-graphite leading-relaxed">
            <strong>הערה חשובה:</strong> קצב ההתקדמות ותוצאות הטיפול משתנים מאדם לאדם ותלויים במצב העור ההתחלתי, התגובה הביולוגית וההתמדה בשגרת הטיפוח הביתית.
          </p>
        </div>
      </div>
    </section>
  );
};
