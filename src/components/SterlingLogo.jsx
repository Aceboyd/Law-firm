import React from 'react';

const SterlingLogo = ({ variant = 'light', size = 'medium', className = '' }) => {
  // Size mapping for the SVG symbol
  const symbolSizes = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-14 h-14',
  };

  // Text sizes
  const titleSizes = {
    small: 'text-lg',
    medium: 'text-xl sm:text-2xl',
    large: 'text-2xl sm:text-3xl',
  };

  const subtitleSizes = {
    small: 'text-[9px]',
    medium: 'text-[11px]',
    large: 'text-xs',
  };

  const isDarkBg = variant === 'dark';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Sterling Chambers Emblem */}
      <div className={`relative flex-shrink-0 ${symbolSizes[size]} transition-transform duration-300 hover:scale-105`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
        >
          <defs>
            {/* Rich Gold Gradient */}
            <linearGradient id="sterlingGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F7E0A3" />
              <stop offset="35%" stopColor="#D4AF37" />
              <stop offset="70%" stopColor="#AA7C11" />
              <stop offset="100%" stopColor="#6A4E08" />
            </linearGradient>

            {/* Sterling Silver/White Accent Gradient */}
            <linearGradient id="sterlingShine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            {/* Deep Slate Navy Gradient */}
            <linearGradient id="deepSlateSterling" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2E3A59" />
              <stop offset="100%" stopColor="#171E30" />
            </linearGradient>

            {/* Subtle Glow Filter */}
            <filter id="sterlingGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Outer Shield Frame */}
          <polygon
            points="50,4 90,26 90,74 50,96 10,74 10,26"
            fill="url(#deepSlateSterling)"
            stroke="url(#sterlingGold)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Inner Hexagonal Border */}
          <polygon
            points="50,11 83,30 83,70 50,89 17,70 17,30"
            fill="none"
            stroke="url(#sterlingGold)"
            strokeWidth="1"
            strokeOpacity="0.4"
          />

          {/* Stylized S Crest & Pillar of Justice */}
          <path
            d="M 62 30 C 62 25, 38 25, 38 36 C 38 48, 62 48, 62 60 C 62 72, 38 71, 38 66"
            stroke="url(#sterlingGold)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Scales Beam */}
          <path
            d="M 28 46 L 72 46"
            stroke="url(#sterlingShine)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Left Scale Pan */}
          <path d="M 28 46 L 22 56 L 34 56 Z" fill="url(#sterlingGold)" opacity="0.8" />

          {/* Right Scale Pan */}
          <path d="M 72 46 L 66 56 L 78 56 Z" fill="url(#sterlingGold)" opacity="0.8" />

          {/* Center Star/Diamond Accent */}
          <polygon points="50,18 53,23 50,28 47,23" fill="#FFF" filter="url(#sterlingGlow)" />
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col justify-center leading-none">
        <span
          className={`font-serif font-bold tracking-wider ${titleSizes[size]} ${
            isDarkBg ? 'text-white' : 'text-[#2E3A59]'
          }`}
        >
          STERLING CHAMBERS
        </span>
        <span
          className={`font-semibold tracking-[0.22em] uppercase mt-1 ${subtitleSizes[size]} text-[#D4AF37]`}
        >
          Legal & Strategic Counsel
        </span>
      </div>
    </div>
  );
};

export default SterlingLogo;
