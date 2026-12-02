import React from 'react';

interface InnomedLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const InnomedLogo: React.FC<InnomedLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
}) => {
  const iconDimensions =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Architectural Medical Cross + Care Curve Mark */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="innomedMarkGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="url(#innomedMarkGrad)" />
        {/* Clean Swiss-inspired medical cross */}
        <path
          d="M17.25 9.5C17.25 8.94772 17.6977 8.5 18.25 8.5H21.75C22.3023 8.5 22.75 8.94772 22.75 9.5V17.25H30.5C31.0523 17.25 31.5 17.6977 31.5 18.25V21.75C31.5 22.3023 31.0523 22.75 30.5 22.75H22.75V30.5C22.75 31.0523 22.3023 31.5 21.75 31.5H18.25C17.6977 31.5 17.25 31.0523 17.25 30.5V22.75H9.5C8.94772 22.75 8.5 22.3023 8.5 21.75V18.25C8.5 17.6977 8.94772 17.25 9.5 17.25H17.25V9.5Z"
          fill="#FFFFFF"
          fillOpacity="0.96"
        />
        {/* Subtle precision vital-pulse trace across center */}
        <path
          d="M10.5 20H15.2L17.4 15.8L20.4 24.4L22.8 18.4L24.5 20H29.5"
          stroke="#0284C7"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`${textSize} font-extrabold tracking-tight leading-none ${
            variant === 'light' ? 'text-white' : 'text-slate-900'
          }`}
        >
          INNO
          <span className={variant === 'light' ? 'text-sky-400' : 'text-sky-600'}>
            MED
          </span>
        </span>
      )}
    </span>
  );
};
