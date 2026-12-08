import React from 'react';
import { BUSINESS_INFO } from '../../data/business';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  showHebrewSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  showHebrewSubtitle = true,
}) => {
  const isFooter = variant === 'footer';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 min-w-0">
      {/* Minimalist continuous-line face cradled by two slender hands (matching Hila's business card) */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={isFooter ? 'h-11 w-11 shrink-0' : 'h-9 w-9 sm:h-10 sm:w-10 shrink-0'}
      >
        <circle
          cx="24"
          cy="24"
          r="22.5"
          stroke={isFooter ? '#B08D79' : '#E8E2DA'}
          strokeWidth="1"
        />
        {/* Outer left & right slender hands curving along cheeks */}
        <path
          d="M15.6 38.2C11.8 33.4 10.6 26.8 11.4 20.6C11.8 17.6 13.1 14.9 14.5 13.6C15.1 13 15.8 13.5 15.6 14.5C15.1 17.2 14.6 20.2 15.2 23.6"
          stroke={isFooter ? '#FAF8F5' : '#1C1A19'}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3 18.8C13.6 16.5 14.1 14.7 14.7 13.6"
          stroke={isFooter ? '#FAF8F5' : '#1C1A19'}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M32.4 38.2C36.2 33.4 37.4 26.8 36.6 20.6C36.2 17.6 34.9 14.9 33.5 13.6C32.9 13 32.2 13.5 32.4 14.5C32.9 17.2 33.4 20.2 32.8 23.6"
          stroke={isFooter ? '#FAF8F5' : '#1C1A19'}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M34.7 18.8C34.4 16.5 33.9 14.7 33.3 13.6"
          stroke={isFooter ? '#FAF8F5' : '#1C1A19'}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        {/* Gentle oval jawline & brow contour */}
        <path
          d="M17.2 14.2C19.1 11.7 21.4 10.6 24 10.6C26.6 10.6 28.9 11.7 30.8 14.2"
          stroke={isFooter ? '#E8E2DA' : '#7A5B4B'}
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M16.2 25.2C16.8 31.2 20.1 35.4 24 35.4C27.9 35.4 31.2 31.2 31.8 25.2"
          stroke={isFooter ? '#FAF8F5' : '#1C1A19'}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Serene closed eyes */}
        <path
          d="M18.6 21.4C19.6 22.4 21.2 22.4 22.2 21.4"
          stroke="#B08D79"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M25.8 21.4C26.8 22.4 28.4 22.4 29.4 21.4"
          stroke="#B08D79"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        {/* Delicate nose bridge */}
        <path
          d="M24.1 19.6C24.2 22.5 23.7 24.7 23.1 26.2C23.7 26.5 24.4 26.5 24.9 26.2"
          stroke={isFooter ? '#E8E2DA' : '#7A5B4B'}
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Soft lips */}
        <path
          d="M21.8 29.7C22.9 30.6 25.1 30.6 26.2 29.7"
          stroke="#B08D79"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col text-start min-w-0">
        <div dir="ltr" className="flex flex-col leading-none">
          <span
            className={`font-wordmark uppercase font-medium ${
              isFooter
                ? 'text-xl tracking-[0.2em] text-alabaster'
                : 'text-base sm:text-xl tracking-[0.14em] sm:tracking-[0.2em] text-charcoal'
            }`}
          >
            {BUSINESS_INFO.brandWordmark}
          </span>
          <span
            className={`font-sans uppercase ${
              isFooter
                ? 'text-[9px] tracking-[0.26em] mt-1 text-champagne/80'
                : 'text-[8px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.26em] mt-0.5 sm:mt-1 text-bronze-dark'
            }`}
          >
            {BUSINESS_INFO.brandSubtitle}
          </span>
        </div>
        {showHebrewSubtitle && (
          <span
            className={`text-[10px] sm:text-[11px] font-medium mt-0.5 truncate ${
              isFooter ? 'text-champagne/90' : 'text-graphite'
            }`}
          >
            {BUSINESS_INFO.hebrewShortName}
          </span>
        )}
      </div>
    </div>
  );
};
