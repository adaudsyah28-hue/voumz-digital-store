import React from 'react';

/**
 * Lightweight animated SVG corner illustrations strictly for featured Bento cards.
 * Uses only compositor-safe opacity & transform animations with low opacity so card text stays 100% legible.
 */
export const BentoWebIllustration: React.FC = () => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    className="bento-decor bento-decor-web"
    aria-hidden="true"
  >
    <rect x="10" y="10" width="160" height="100" rx="10" stroke="#A855F7" strokeOpacity="0.45" strokeWidth="1.2" />
    <line x1="10" y1="30" x2="170" y2="30" stroke="#A855F7" strokeOpacity="0.3" strokeWidth="1" />
    <circle cx="24" cy="20" r="2.5" fill="#C084FC" fillOpacity="0.6" />
    <circle cx="34" cy="20" r="2.5" fill="#60A5FA" fillOpacity="0.6" />
    <circle cx="44" cy="20" r="2.5" fill="#34D399" fillOpacity="0.6" />

    <rect x="24" y="42" width="52" height="7" rx="3.5" fill="#C084FC" fillOpacity="0.45" className="wire-pulse" />
    <rect x="24" y="56" width="96" height="5" rx="2.5" fill="#9A9AB3" fillOpacity="0.35" className="wire-pulse-delay-1" />
    <rect x="24" y="68" width="76" height="5" rx="2.5" fill="#9A9AB3" fillOpacity="0.3" className="wire-pulse-delay-2" />
    <rect x="24" y="84" width="38" height="14" rx="4" fill="#A855F7" fillOpacity="0.3" stroke="#C084FC" strokeOpacity="0.5" />
    <rect x="70" y="84" width="38" height="14" rx="4" fill="#3B82F6" fillOpacity="0.22" stroke="#60A5FA" strokeOpacity="0.45" />
    <rect x="116" y="84" width="38" height="14" rx="4" fill="#A855F7" fillOpacity="0.18" stroke="#A855F7" strokeOpacity="0.35" />
  </svg>
);

export const BentoGamingIllustration: React.FC = () => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    className="bento-decor bento-decor-cube"
    aria-hidden="true"
  >
    {/* Subtle outer orbit ring */}
    <circle cx="70" cy="70" r="56" stroke="#34D399" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="6 6" />
    {/* Isometric cube emblem — rotates smoothly on card hover */}
    <g className="bento-cube-inner">
      <path d="M70 28L106 49L70 70L34 49L70 28Z" fill="#10B981" fillOpacity="0.22" stroke="#34D399" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M34 49L70 70V112L34 91V49Z" fill="#059669" fillOpacity="0.22" stroke="#34D399" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M106 49L70 70V112L106 91V49Z" fill="#34D399" fillOpacity="0.14" stroke="#6EE7B7" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="70" cy="70" r="4" fill="#D1FAE5" fillOpacity="0.85" />
    </g>
  </svg>
);
