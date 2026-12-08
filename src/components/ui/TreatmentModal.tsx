import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Clock, MessageCircle, ShieldAlert, Sparkles, X } from 'lucide-react';
import { Treatment } from '../../types';
import { buildWhatsAppUrl } from '../../data/business';
import { SITE_CONTENT } from '../../content';

interface TreatmentModalProps {
  treatment: Treatment | null;
  onClose: () => void;
}

export const TreatmentModal: React.FC<TreatmentModalProps> = ({ treatment, onClose }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!treatment) return;

    const previousFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocused?.focus();
    };
  }, [treatment, onClose]);

  if (!treatment || typeof document === 'undefined') return null;

  const whatsappUrl = buildWhatsAppUrl(treatment.whatsappMessage);
  const modalContent = SITE_CONTENT.treatments.modal;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-charcoal/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="treatment-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[92dvh] sm:max-h-[90dvh] rounded-t-3xl sm:rounded-3xl bg-alabaster border border-champagne shadow-editorial flex flex-col overflow-hidden text-start">
        <div className="shrink-0 flex items-start justify-between gap-3 px-5 pt-5 pb-4 sm:px-8 sm:pt-7 sm:pb-5 border-b border-champagne bg-alabaster">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center rounded-full bg-linen border border-champagne px-3 py-1 text-xs font-medium text-bronze-dark">
                {treatment.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-graphite">
                <Clock className="h-3.5 w-3.5 text-bronze-dark" aria-hidden="true" />
                {treatment.duration}
              </span>
              {treatment.price && (
                <span className="inline-flex items-center rounded-full bg-charcoal px-3 py-1 text-xs font-bold text-alabaster whitespace-nowrap">
                  {treatment.price}
                </span>
              )}
              {treatment.priceNote && (
                <span className="text-xs font-medium text-bronze-dark">
                  ({treatment.priceNote})
                </span>
              )}
            </div>
            <h3
              id="treatment-modal-title"
              className="font-editorial text-xl sm:text-3xl font-bold text-charcoal"
            >
              {treatment.title}
            </h3>
            <p className="text-sm sm:text-base text-graphite mt-1">{treatment.subtitle}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="סגירת פרטי הטיפול"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white border border-champagne text-charcoal hover:border-bronze transition-colors shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6 space-y-5 sm:space-y-6">
          {/* What it is */}
          <section aria-label="מהו הטיפול">
            <h4 className="font-editorial text-lg font-bold text-charcoal mb-2">
              {modalContent.whatItIsTitle}
            </h4>
            <p className="text-sm sm:text-base leading-relaxed text-graphite">
              {treatment.whatItIs}
            </p>
          </section>

          {/* Who it is for */}
          <section aria-label="למי הטיפול מתאים" className="rounded-2xl bg-white border border-champagne p-4 sm:p-5">
            <h4 className="font-editorial text-lg font-bold text-charcoal mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-bronze-dark" aria-hidden="true" />
              <span>{modalContent.whoItIsForTitle}</span>
            </h4>
            <ul className="space-y-2 text-sm text-graphite">
              {treatment.whoItIsFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* What to expect */}
          <section aria-label="מהלך הטיפול בקליניקה">
            <h4 className="font-editorial text-lg font-bold text-charcoal mb-3">
              {modalContent.whatToExpectTitle}
            </h4>
            <ol className="space-y-2.5 text-sm text-graphite">
              {treatment.whatToExpect.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linen border border-champagne text-xs font-semibold text-bronze-dark">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Pre and Post Care Tips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="rounded-2xl bg-white border border-champagne p-4">
              <h4 className="font-semibold text-sm text-charcoal mb-2.5">{modalContent.preCareTitle}</h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-graphite list-disc ps-4">
                {treatment.preCareTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl bg-white border border-champagne p-4">
              <h4 className="font-semibold text-sm text-charcoal mb-2.5">{modalContent.postCareTitle}</h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-graphite list-disc ps-4">
                {treatment.postCareTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </section>
          </div>

          <p className="flex items-start gap-2 text-xs text-graphite bg-linen/70 rounded-xl p-3 border border-champagne">
            <ShieldAlert className="h-4 w-4 text-bronze-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>{modalContent.disclaimer}</span>
          </p>
        </div>

        <div className="shrink-0 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-5 border-t border-champagne bg-alabaster flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-alabaster hover:bg-bronze-dark transition-colors shadow-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {modalContent.whatsappCtaPrefix} {treatment.title} {modalContent.whatsappCtaSuffix}
            </span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-champagne bg-white px-5 py-2.5 text-sm font-medium text-charcoal hover:border-bronze transition-colors"
          >
            {modalContent.backButton}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
