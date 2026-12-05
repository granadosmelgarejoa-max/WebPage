import React from 'react';

interface KryronLogoProps {
  className?: string;
  showSubtitle?: boolean;
}

export const KryronLogo: React.FC<KryronLogoProps> = ({
  className = '',
  showSubtitle = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="kryronHexGrad" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#1677FF" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <path
          d="M20 2.5L35.2 11.25V28.75L20 37.5L4.8 28.75V11.25L20 2.5Z"
          fill="#0B1324"
          stroke="url(#kryronHexGrad)"
          strokeWidth="2.2"
        />
        <path
          d="M14.5 11.5V28.5M14.5 20.5L25 11.5M18.2 17.5L26 28.5"
          stroke="#F8FAFC"
          strokeWidth="2.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M22.5 13.7L25.5 11.1"
          stroke="#38BDF8"
          strokeWidth="2.8"
          strokeLinecap="square"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-extrabold tracking-[0.12em] text-white whitespace-nowrap">
          KRYRON
        </span>
        {showSubtitle && (
          <span className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-sky-400 whitespace-nowrap">
            ARTÍCULOS DEPORTIVOS
          </span>
        )}
      </div>
    </div>
  );
};
