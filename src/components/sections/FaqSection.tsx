import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faq';
import { SITE_CONTENT } from '../../content';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const content = SITE_CONTENT.faq;

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-12 sm:py-24 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-wider text-bronze-dark uppercase">
            {content.eyebrow}
          </span>
          <h2 id="faq-heading" className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal mt-2">
            {content.heading}
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-champagne bg-alabaster/70 overflow-hidden transition-colors"
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 p-4 sm:p-6 text-start font-editorial text-base sm:text-xl font-bold text-charcoal hover:bg-linen/60 transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-bronze-dark shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-4 sm:px-6 pb-4 sm:pb-6 pt-1 text-sm sm:text-base text-graphite leading-relaxed border-t border-champagne/60"
                  >
                    {item.answer.replace(/<!--[\s\S]*?-->/g, '').trim()}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
