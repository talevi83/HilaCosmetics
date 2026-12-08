import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, Contrast, Eye, PauseCircle, RotateCcw, Type, X } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const AccessibilityToolbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const {
    fontScale,
    highContrast,
    highlightLinks,
    reduceMotion,
    setFontScale,
    toggleHighContrast,
    toggleHighlightLinks,
    toggleReduceMotion,
    resetAll,
  } = useAccessibility();

  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handlePointerOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerOutside);
    document.addEventListener('touchstart', handlePointerOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerOutside);
      document.removeEventListener('touchstart', handlePointerOutside);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={`fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6 start-3 sm:start-4 md:start-6 ${
        open ? 'z-50' : 'z-40'
      }`}
    >
      {open && (
        <div
          ref={panelRef}
          id="accessibility-toolbar-panel"
          role="dialog"
          aria-modal="false"
          aria-label="תפריט כלי נגישות"
          className="mb-3 w-[min(20rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain rounded-2xl bg-white border border-champagne shadow-editorial p-4 sm:p-5 text-start"
        >
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-champagne">
            <div className="flex items-center gap-2">
              <Accessibility className="h-5 w-5 text-bronze-dark" aria-hidden="true" />
              <h2 className="font-editorial text-lg font-bold text-charcoal">כלי נגישות</h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className="rounded-full p-1.5 text-graphite hover:bg-linen hover:text-charcoal"
              aria-label="סגירת תפריט נגישות"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3">
            {/* Font size selector */}
            <div className="rounded-xl bg-alabaster p-3 border border-champagne/80">
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal mb-2">
                <Type className="h-4 w-4 text-bronze-dark" aria-hidden="true" />
                <span>גודל טקסט</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="בחירת גודל גופן">
                {[
                  { id: 'normal', label: 'רגיל' },
                  { id: 'lg', label: 'גדול' },
                  { id: 'xl', label: 'גדול מאוד' },
                ].map((opt) => {
                  const active = fontScale === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFontScale(opt.id as 'normal' | 'lg' | 'xl')}
                      aria-pressed={active}
                      className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-colors border ${
                        active
                          ? 'bg-charcoal text-alabaster border-charcoal'
                          : 'bg-white text-charcoal border-champagne hover:border-bronze'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium border transition-colors ${
                highContrast
                  ? 'bg-charcoal text-alabaster border-charcoal'
                  : 'bg-alabaster text-charcoal border-champagne hover:border-bronze'
              }`}
            >
              <span className="flex items-center gap-2">
                <Contrast className="h-4 w-4" aria-hidden="true" />
                <span>ניגודיות גבוהה</span>
              </span>
              <span className="text-xs">{highContrast ? 'פעיל' : 'כבוי'}</span>
            </button>

            <button
              type="button"
              onClick={toggleHighlightLinks}
              aria-pressed={highlightLinks}
              className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium border transition-colors ${
                highlightLinks
                  ? 'bg-charcoal text-alabaster border-charcoal'
                  : 'bg-alabaster text-charcoal border-champagne hover:border-bronze'
              }`}
            >
              <span className="flex items-center gap-2">
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>הדגשת קישורים וכפתורים</span>
              </span>
              <span className="text-xs">{highlightLinks ? 'פעיל' : 'כבוי'}</span>
            </button>

            <button
              type="button"
              onClick={toggleReduceMotion}
              aria-pressed={reduceMotion}
              className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium border transition-colors ${
                reduceMotion
                  ? 'bg-charcoal text-alabaster border-charcoal'
                  : 'bg-alabaster text-charcoal border-champagne hover:border-bronze'
              }`}
            >
              <span className="flex items-center gap-2">
                <PauseCircle className="h-4 w-4" aria-hidden="true" />
                <span>עצירת אנימציות</span>
              </span>
              <span className="text-xs">{reduceMotion ? 'פעיל' : 'כבוי'}</span>
            </button>

            <div className="pt-2 flex items-center justify-between gap-2 border-t border-champagne">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-graphite hover:text-charcoal py-1"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>איפוס הגדרות</span>
              </button>
              <Link
                to="/accessibility"
                onClick={() => setOpen(false)}
                className="text-xs font-semibold text-bronze-dark hover:underline"
              >
                הצהרת נגישות ←
              </Link>
            </div>
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="accessibility-toolbar-panel"
        aria-label="פתיחת תפריט נגישות"
        className="inline-flex items-center justify-center h-11 w-11 rounded-full bg-white text-charcoal border border-champagne shadow-soft hover:border-bronze transition-colors"
      >
        <Accessibility className="h-5 w-5 text-bronze-dark" aria-hidden="true" />
      </button>
    </div>
  );
};
