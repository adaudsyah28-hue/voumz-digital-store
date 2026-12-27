import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Combined VOUMZ logo mark (uploaded PNG avatar) + stacked extended white wordmark.
 */
export const VoumzLogo: React.FC<{ size?: 'nav' | 'footer'; className?: string }> = ({
  size = 'nav',
  className = '',
}) => (
  <span className={`flex items-center gap-3 ${className}`.trim()}>
    <span
      className={`rounded-lg bg-black border border-white/15 overflow-hidden shrink-0 ${
        size === 'footer' ? 'w-11 h-11' : 'w-9 h-9 sm:w-10 sm:h-10'
      }`}
    >
      <img
        src="/assets/aistudio/VOUMZ_Digital_Store_Logo_4da31a3d.png"
        alt="Logo VOUMZ Digital Store"
        className="w-full h-full object-contain block"
      />
    </span>
    <span className={`voumz-logo ${size === 'footer' ? 'voumz-logo-footer' : ''}`.trim()}>
      <span className="voumz-word">VOUMZ</span>
      <span className="voumz-sub">DIGITAL STORE</span>
    </span>
  </span>
);

export interface ServiceTheme {
  boxStyle: React.CSSProperties;
  labelColor: string;
}

/**
 * Harmonious category theme tokens (zero blur, pure crisp CSS gradient & subtle border glow).
 */
export function getServiceTheme(category: string): ServiceTheme {
  switch (category) {
    case 'website':
      return {
        boxStyle: {
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.24) 0%, rgba(99, 102, 241, 0.20) 100%)',
          borderColor: 'rgba(99, 102, 241, 0.45)',
          boxShadow: 'inset 0 1px 0 rgba(147, 197, 253, 0.22), 0 0 18px -10px rgba(99, 102, 241, 0.65)',
        },
        labelColor: '#93c5fd',
      };
    case 'desain':
      return {
        boxStyle: {
          background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.24) 0%, rgba(236, 72, 153, 0.20) 100%)',
          borderColor: 'rgba(217, 70, 239, 0.45)',
          boxShadow: 'inset 0 1px 0 rgba(240, 171, 252, 0.22), 0 0 18px -10px rgba(236, 72, 153, 0.65)',
        },
        labelColor: '#f0abfc',
      };
    case 'tugas-it':
      return {
        boxStyle: {
          background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.24) 0%, rgba(59, 130, 246, 0.20) 100%)',
          borderColor: 'rgba(34, 211, 238, 0.45)',
          boxShadow: 'inset 0 1px 0 rgba(103, 232, 249, 0.22), 0 0 18px -10px rgba(6, 182, 212, 0.65)',
        },
        labelColor: '#67e8f9',
      };
    case 'konten':
      return {
        boxStyle: {
          background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.24) 0%, rgba(245, 158, 11, 0.20) 100%)',
          borderColor: 'rgba(251, 146, 60, 0.45)',
          boxShadow: 'inset 0 1px 0 rgba(253, 186, 116, 0.22), 0 0 18px -10px rgba(249, 115, 22, 0.65)',
        },
        labelColor: '#fdba74',
      };
    case 'gaming':
    default:
      return {
        boxStyle: {
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.24) 0%, rgba(34, 197, 94, 0.18) 100%)',
          borderColor: 'rgba(52, 211, 153, 0.46)',
          boxShadow: 'inset 0 1px 0 rgba(110, 231, 183, 0.22), 0 0 18px -10px rgba(16, 185, 129, 0.65)',
        },
        labelColor: '#6ee7b7',
      };
  }
}

/**
 * Crisp duotone SVG icons matched to each service category.
 */
export const ServiceIcon: React.FC<{ serviceId: string; className?: string }> = ({
  serviceId,
  className = 'w-[22px] h-[22px]',
}) => {
  switch (serviceId) {
    case 'katalog':
      // Website: Web Dagangan — Blue-Indigo Browser Duotone
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="17" rx="3" fill="#6366F1" fillOpacity="0.28" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M2.5 8.5H21.5" stroke="#818CF8" strokeWidth="1.6" />
          <circle cx="6" cy="6" r="1" fill="#BFDBFE" />
          <circle cx="9.2" cy="6" r="1" fill="#C7D2FE" />
          <path d="M6.5 12.2H12.5M6.5 15.6H10.5" stroke="#DBEAFE" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="14.5" y="11.5" width="4.5" height="5" rx="1" fill="#93C5FD" fillOpacity="0.4" stroke="#E0E7FF" strokeWidth="1.4" />
        </svg>
      );
    case 'porto':
      // Website: Web Portofolio — Blue-Indigo Code Browser Duotone
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="3" fill="#3B82F6" fillOpacity="0.26" stroke="#818CF8" strokeWidth="1.7" />
          <path d="M2.5 8.5H21.5" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M9 12.2L6.8 14.3L9 16.4" stroke="#DBEAFE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 12.2L17.2 14.3L15 16.4" stroke="#DBEAFE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.9 11.4L11.1 17.2" stroke="#93C5FD" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'poster':
      // Desain: Poster — Purple-Pink Palette Duotone
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C7.03 3 3 6.8 3 11.5C3 16.2 7.03 20 12 20H13.5C14.88 20 16 18.88 16 17.5C16 16.9 15.78 16.34 15.42 15.9C15.1 15.52 14.95 15.05 14.95 14.6C14.95 13.72 15.67 13 16.55 13H18.2C19.75 13 21 11.75 21 10.2C21 6.2 16.97 3 12 3Z"
            fill="#A855F7"
            fillOpacity="0.28"
            stroke="#E879F9"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="11.2" r="1.4" fill="#F9A8D4" />
          <circle cx="11.2" cy="7.5" r="1.4" fill="#F5D0FE" />
          <circle cx="15.8" cy="8.2" r="1.4" fill="#FBCFE8" />
          <circle cx="8.8" cy="15.5" r="1.2" fill="#E9D5FF" />
        </svg>
      );
    case 'logo':
      // Desain: Logo — Purple-Pink Pen-Tool Duotone
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.2L18.5 11.5L15 19.5H9L5.5 11.5L12 3.2Z"
            fill="#EC4899"
            fillOpacity="0.26"
            stroke="#D946EF"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M12 3.2V10.5" stroke="#F5D0FE" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.9" fill="#FAE8FF" stroke="#A855F7" strokeWidth="1.2" />
          <path d="M7.5 21H16.5" stroke="#F9A8D4" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'cisco':
      // Tugas IT: Cisco — Cyan-Blue Network/Server Duotone
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="3.5" width="16" height="6" rx="1.8" fill="#06B6D4" fillOpacity="0.28" stroke="#22D3EE" strokeWidth="1.65" />
          <circle cx="7.5" cy="6.5" r="1" fill="#CFFAFE" />
          <path d="M11 6.5H16.5" stroke="#A5F3FC" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 9.5V14.5M12 14.5H6.5V17.5M12 14.5H17.5V17.5" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6.5" cy="19" r="2" fill="#3B82F6" fillOpacity="0.3" stroke="#7DD3FC" strokeWidth="1.6" />
          <circle cx="17.5" cy="19" r="2" fill="#3B82F6" fillOpacity="0.3" stroke="#7DD3FC" strokeWidth="1.6" />
        </svg>
      );
    case 'animasi':
      // Konten: Animasi — Orange-Amber Film/Play Duotone
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="3" fill="#F97316" fillOpacity="0.28" stroke="#FB923C" strokeWidth="1.7" />
          <path d="M3 8.8H21" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M7.5 4.5L9.5 8.8M13 4.5L15 8.8" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M10.2 11.4L15.4 14.2L10.2 17V11.4Z" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
    case 'afk':
      // Gaming: Joki AFK Roblox — Green-Emerald Gamepad Duotone
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7.5 7H16.5C19.2 7 21 9.1 21.4 11.9L21.9 15.2C22.2 17.2 20.6 19 18.6 19C17.6 19 16.7 18.5 16.1 17.7L14.8 16H9.2L7.9 17.7C7.3 18.5 6.4 19 5.4 19C3.4 19 1.8 17.2 2.1 15.2L2.6 11.9C3 9.1 4.8 7 7.5 7Z"
            fill="#10B981"
            fillOpacity="0.28"
            stroke="#34D399"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M8 10.5V13.7M6.4 12.1H9.6" stroke="#D1FAE5" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="15.4" cy="11.2" r="1.1" fill="#A7F3D0" />
          <circle cx="17.8" cy="13.2" r="1.1" fill="#6EE7B7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="#38BDF8" strokeWidth="1.7" />
        </svg>
      );
  }
};

/**
 * Ultra-subtle static SVG watermark (opacity-5) tucked in bottom-right of standard Bento cards.
 * Zero blur, zero animation overhead.
 */
export const ServiceCardWatermark: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  switch (serviceId) {
    case 'katalog':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 -bottom-4 w-32 h-32 text-indigo-400 opacity-[0.055]"
        >
          <rect x="12" y="18" width="96" height="84" rx="14" stroke="currentColor" strokeWidth="5" />
          <line x1="12" y1="40" x2="108" y2="40" stroke="currentColor" strokeWidth="4" />
          <rect x="26" y="54" width="28" height="32" rx="6" stroke="currentColor" strokeWidth="4.5" />
          <rect x="64" y="54" width="30" height="14" rx="4" stroke="currentColor" strokeWidth="4.5" />
          <rect x="64" y="74" width="22" height="12" rx="4" stroke="currentColor" strokeWidth="4.5" />
        </svg>
      );
    case 'porto':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 -bottom-4 w-32 h-32 text-blue-400 opacity-[0.055]"
        >
          <rect x="12" y="18" width="96" height="84" rx="14" stroke="currentColor" strokeWidth="5" />
          <line x1="12" y1="40" x2="108" y2="40" stroke="currentColor" strokeWidth="4" />
          <path d="M44 58L30 71L44 84M76 58L90 71L76 84M65 54L55 88" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'poster':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 -bottom-4 w-32 h-32 text-fuchsia-400 opacity-[0.055]"
        >
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="5" />
          <circle cx="42" cy="48" r="7" fill="currentColor" />
          <circle cx="64" cy="36" r="7" fill="currentColor" />
          <circle cx="84" cy="52" r="7" fill="currentColor" />
          <circle cx="48" cy="76" r="6" fill="currentColor" />
        </svg>
      );
    case 'logo':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 -bottom-4 w-32 h-32 text-pink-400 opacity-[0.055]"
        >
          <path d="M60 12L98 54L78 96H42L22 54L60 12Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
          <circle cx="60" cy="56" r="10" stroke="currentColor" strokeWidth="5" />
          <line x1="60" y1="12" x2="60" y2="46" stroke="currentColor" strokeWidth="4" />
        </svg>
      );
    case 'cisco':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 -bottom-4 w-32 h-32 text-cyan-400 opacity-[0.055]"
        >
          <rect x="20" y="16" width="80" height="28" rx="8" stroke="currentColor" strokeWidth="5" />
          <path d="M60 44V70M60 70H28V88M60 70H92V88" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <circle cx="28" cy="96" r="10" stroke="currentColor" strokeWidth="5" />
          <circle cx="92" cy="96" r="10" stroke="currentColor" strokeWidth="5" />
        </svg>
      );
    case 'animasi':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 -bottom-4 w-32 h-32 text-amber-400 opacity-[0.055]"
        >
          <rect x="14" y="20" width="92" height="80" rx="14" stroke="currentColor" strokeWidth="5" />
          <line x1="14" y1="42" x2="106" y2="42" stroke="currentColor" strokeWidth="4" />
          <path d="M50 56L78 72L50 88V56Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      );
    case 'afk':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-4 -bottom-4 w-32 h-32 text-emerald-400 opacity-[0.055]"
        >
          <path
            d="M36 36H84C98 36 106 47 108 62L110 78C111 88 103 97 93 97C87 97 82 94 78 90L72 82H48L42 90C38 94 33 97 27 97C17 97 9 88 10 78L12 62C14 47 22 36 36 36Z"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M40 53V69M32 61H48" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <circle cx="78" cy="56" r="5" fill="currentColor" />
          <circle cx="90" cy="66" r="5" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
};

export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.05 20.15C10.57 20.15 9.12 19.75 7.85 19L7.55 18.82L4.43 19.64L5.26 16.6L5.06 16.29C4.24 14.98 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.68 12.05 3.68C14.25 3.68 16.31 4.54 17.87 6.1C19.42 7.66 20.28 9.72 20.28 11.92C20.28 16.46 16.59 20.15 12.05 20.15ZM16.56 14C16.31 13.88 15.09 13.28 14.87 13.2C14.64 13.11 14.48 13.07 14.31 13.32C14.15 13.57 13.67 14.13 13.53 14.3C13.39 14.46 13.24 14.48 13 14.36C12.75 14.23 11.95 13.97 11.01 13.13C10.27 12.47 9.77 11.66 9.63 11.41C9.49 11.16 9.61 11.03 9.74 10.9C9.85 10.79 9.99 10.61 10.11 10.47C10.23 10.33 10.28 10.22 10.36 10.06C10.44 9.89 10.4 9.75 10.34 9.63C10.28 9.5 9.78 8.29 9.58 7.8C9.38 7.32 9.18 7.38 9.03 7.38C8.88 7.37 8.72 7.37 8.55 7.37C8.39 7.37 8.12 7.43 7.89 7.68C7.66 7.93 7.02 8.53 7.02 9.75C7.02 10.97 7.91 12.15 8.03 12.31C8.16 12.48 9.78 14.98 12.26 16.05C12.85 16.31 13.31 16.46 13.67 16.57C14.26 16.76 14.8 16.73 15.23 16.67C15.71 16.6 16.7 16.07 16.9 15.49C17.11 14.91 17.11 14.42 17.05 14.31C16.99 14.21 16.81 14.13 16.56 14Z" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
  </svg>
);

export const TikTokIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.6 3C16.9 5.3 18.4 6.9 20.6 7.2V10.1C19.1 10.1 17.7 9.6 16.6 8.8V14.7C16.6 18.2 13.8 21 10.3 21C6.8 21 4 18.2 4 14.7C4 11.2 6.8 8.4 10.3 8.4C10.7 8.4 11.1 8.4 11.5 8.5V11.5C11.1 11.4 10.7 11.3 10.3 11.3C8.4 11.3 6.9 12.8 6.9 14.7C6.9 16.6 8.4 18.1 10.3 18.1C12.2 18.1 13.7 16.6 13.7 14.7V3H16.6Z" />
  </svg>
);
