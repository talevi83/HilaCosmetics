import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BeforeAfterCase } from '../../types';
import { SITE_CONTENT } from '../../content';

interface BeforeAfterSliderProps {
  item: BeforeAfterCase;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ item }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const hasImages = Boolean(item.beforeImage && item.afterImage);
  const hasComposite = Boolean(item.compositeImage);
  const { beforeBadge, afterBadge, protocolPrefix } = SITE_CONTENT.beforeAfter;

  const updatePositionFromClientX = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width === 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(92, Math.max(8, Math.round(rawPercent)));
    setPosition(clamped);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((prev) => Math.max(8, prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((prev) => Math.min(92, prev + 5));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(8);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(92);
    }
  };

  return (
    <article className="w-full rounded-3xl bg-white border border-champagne overflow-hidden shadow-soft flex flex-col">
      {hasComposite ? (
        <div className="relative h-64 sm:h-80 overflow-hidden bg-linen">
          <img
            src={item.compositeImage}
            alt={item.compositeAlt ?? item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
          <span className="pointer-events-none absolute top-3 end-3 rounded-full bg-white/90 backdrop-blur-sm shadow-sm text-charcoal border border-champagne px-3 py-1 text-xs font-medium">
            {beforeBadge}
          </span>
          <span className="pointer-events-none absolute bottom-3 start-3 rounded-full bg-charcoal/85 backdrop-blur-sm shadow-sm text-alabaster px-3 py-1 text-xs font-medium">
            {afterBadge}
          </span>
        </div>
      ) : (
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          role="slider"
          tabIndex={0}
          aria-label={`השוואת לפני ואחרי - ${item.title}`}
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={position}
          className="relative h-64 sm:h-80 select-none touch-none cursor-ew-resize overflow-hidden bg-linen focus-visible:outline-none"
        >
        {/* AFTER Layer (full width underneath) */}
        {hasImages ? (
          <img
            src={item.afterImage}
            alt={item.afterAlt ?? item.afterCaption}
            draggable={false}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F5] via-[#F2EBE3] to-[#E9DFD4] grid grid-cols-2 w-full h-full">
            <div className="col-start-1 flex flex-col items-center justify-center pt-12 pb-4 ps-3 pe-6 text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-bronze/40 bg-white/75 flex items-center justify-center mb-2.5 shadow-sm">
                <span className="font-editorial text-xs sm:text-sm font-bold text-bronze-dark">{afterBadge}</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-charcoal leading-snug">{item.afterCaption}</p>
              <p className="text-[11px] text-graphite mt-1">מקום לתצלום מאושר (אחרי)</p>
            </div>
          </div>
        )}

        {/* BEFORE Layer (clipped from left to position%) */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          {hasImages ? (
            <img
              src={item.beforeImage}
              alt={item.beforeAlt ?? item.beforeCaption}
              draggable={false}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center pointer-events-none select-none"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#E6DDD4] via-[#DDD2C7] to-[#D2C5B8] grid grid-cols-2">
              <div className="col-start-2 flex flex-col items-center justify-center pt-12 pb-4 ps-6 pe-3 text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-charcoal/25 bg-alabaster/75 flex items-center justify-center mb-2.5">
                  <span className="font-editorial text-xs sm:text-sm font-bold text-charcoal">{beforeBadge}</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-charcoal leading-snug">{item.beforeCaption}</p>
                <p className="text-[11px] text-graphite mt-1">מקום לתצלום מאושר (לפני)</p>
              </div>
            </div>
          )}
        </div>

        {/* Corner Badges */}
        <span className="pointer-events-none absolute top-3 start-3 rounded-full bg-charcoal/85 backdrop-blur-sm shadow-sm text-alabaster px-3 py-1 text-xs font-medium">
          {afterBadge}
        </span>
        <span className="pointer-events-none absolute top-3 end-3 rounded-full bg-white/90 backdrop-blur-sm shadow-sm text-charcoal border border-champagne px-3 py-1 text-xs font-medium">
          {beforeBadge}
        </span>

        {/* Divider line & handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(28,26,25,0.4)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-11 w-11 rounded-full bg-charcoal text-alabaster border-2 border-white shadow-md flex items-center justify-center">
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </div>
      )}

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between text-start">
        <div>
          <span className="inline-block text-xs font-semibold text-bronze-dark mb-1.5">
            {item.sessionsLabel}
          </span>
          <h3 className="font-editorial text-xl font-bold text-charcoal mb-2">{item.title}</h3>
          <p className="text-sm text-graphite leading-relaxed">{item.summary}</p>
        </div>
        <p className="mt-4 pt-3 border-t border-champagne text-xs font-medium text-charcoal">
          {protocolPrefix} {item.treatmentName}
        </p>
      </div>
    </article>
  );
};
