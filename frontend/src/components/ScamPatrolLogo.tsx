import React from 'react';

interface Props {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark'; // 'light' is for dark navbar (white/yellow text), 'dark' is for light background
  showTagline?: boolean;
  className?: string;
}

export const ScamPatrolLogo: React.FC<Props> = ({
  size = 'md',
  variant = 'light',
  showTagline = true,
  className = '',
}) => {
  const isLight = variant === 'light'; // On dark navy background

  // Size mappings
  const iconDimensions = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  }[size];

  const titleSize = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-3xl',
  }[size];

  const taglineSize = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-xs',
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Custom Vector Shield Crest Icon */}
      <div
        className={`${iconDimensions} relative flex-shrink-0 rounded-2xl bg-[#FFDB45] border-2 border-white shadow-[2px_2px_0_#002452] flex items-center justify-center transition-transform group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full p-0.5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Inner Navy Shield */}
          <path
            d="M32 7L49 14.5V30.5C49 41.5 41.5 49.5 32 52.5C22.5 49.5 15 41.5 15 30.5V14.5L32 7Z"
            fill="#002452"
            stroke="#002452"
            strokeWidth="1.5"
          />

          {/* Detective Fedora Hat */}
          <path
            d="M23 23C25 18 29.5 16 32 16C34.5 16 39 18 41 23L43 25.5H21L23 23Z"
            fill="#FFDB45"
          />
          <ellipse cx="32" cy="26" rx="14" ry="2.8" fill="#FFDB45" />
          <rect x="23.5" y="23" width="17" height="2" fill="#EF4444" rx="0.5" />

          {/* Gold Star Badge */}
          <polygon
            points="32,29 34.5,34.5 40,35 36,39 37.5,44.5 32,41.5 26.5,44.5 28,39 24,35 29.5,34.5"
            fill="#FFDB45"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* Siren Alert Dot */}
          <circle cx="50" cy="12" r="4.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center tracking-tight">
          <span
            className={`font-black ${titleSize} uppercase ${
              isLight ? 'text-white' : 'text-[#002452]'
            }`}
          >
            SCAM
          </span>
          <span className={`font-black ${titleSize} uppercase text-[#FFDB45]`}>
            PATROL
          </span>
        </div>

        {showTagline && (
          <span
            className={`font-black ${taglineSize} tracking-widest uppercase mt-0.5 ${
              isLight ? 'text-white/80' : 'text-[#002452]/70'
            }`}
          >
            Citizen Cyber Defense
          </span>
        )}
      </div>
    </div>
  );
};
