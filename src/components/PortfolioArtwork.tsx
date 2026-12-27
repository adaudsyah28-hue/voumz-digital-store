import React from 'react';
import { PortfolioItem } from '../data/portfolio';
import { AnimasiScenePlayer } from './AnimasiScenePlayer';

interface PortfolioArtworkProps {
  type: PortfolioItem['artworkType'];
  large?: boolean;
}

/**
 * Pure SVG/CSS GPU-accelerated showcase mockups — zero external images,
 * crisp at any DPI, and alive at 60fps on both desktop and mobile.
 */
export const PortfolioArtwork: React.FC<PortfolioArtworkProps> = ({ type, large = false }) => {
  const heightClass = large ? 'aspect-[16/9]' : 'aspect-[16/10]';

  switch (type) {
    case 'web-toko':
      return (
        <div className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#232336] bg-[#08080f]`}>
          <svg viewBox="0 0 400 250" className="w-full h-full block" aria-hidden="true">
            <defs>
              <linearGradient id="pkGrad" x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#a855f7" />
                <stop offset="1" stopColor="#3b82f6" />
              </linearGradient>
              <radialGradient id="pkGlow" cx="0.2" cy="0.2" r="0.85">
                <stop stopColor="#a855f7" stopOpacity="0.24" />
                <stop offset="1" stopColor="#08080f" stopOpacity="0" />
              </radialGradient>
              <clipPath id="pkScreenClip">
                <rect x="20" y="45" width="360" height="187" rx="8" />
              </clipPath>
            </defs>
            <rect width="400" height="250" fill="url(#pkGlow)" />

            {/* Static Browser Frame */}
            <rect x="18" y="16" width="364" height="218" rx="12" fill="#0d0d17" stroke="#26263b" />
            <line x1="18" y1="44" x2="382" y2="44" stroke="#232336" />
            <circle cx="34" cy="30" r="3.5" fill="#ef4444" fillOpacity="0.8" />
            <circle cx="46" cy="30" r="3.5" fill="#eab308" fillOpacity="0.8" />
            <circle cx="58" cy="30" r="3.5" fill="#22c55e" fillOpacity="0.8" />
            <rect x="128" y="23" width="144" height="14" rx="4" fill="#141422" stroke="#232336" />
            <text x="200" y="32.5" textAnchor="middle" fill="#9a9ab3" fontSize="6.5" fontFamily="monospace">
              toko-digital.vercel.app
            </text>

            {/* Auto-Scrolling Inner Web Storefront */}
            <g clipPath="url(#pkScreenClip)">
              <g className="pf-web-scroll">
                {/* Mini hero banner */}
                <rect x="34" y="58" width="332" height="58" rx="9" fill="#141424" stroke="#2a2a42" />
                <rect x="48" y="72" width="134" height="9" rx="4" fill="#ececf4" fillOpacity="0.92" />
                <rect x="48" y="87" width="182" height="5" rx="2.5" fill="#9a9ab3" fillOpacity="0.55" />
                <rect x="278" y="76" width="74" height="22" rx="6" fill="url(#pkGrad)" />
                <circle cx="315" cy="87" r="14" fill="none" stroke="#c084fc" strokeWidth="1.8" className="pf-buy-ripple" />
                <text x="315" y="90" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="700" fontFamily="sans-serif">
                  BELI VIA WA
                </text>

                {/* Product cards row 1 (alternating pulse highlight) */}
                <g transform="translate(34, 128)">
                  <rect width="102" height="92" rx="8" fill="#11111c" stroke="#26263b" />
                  <rect width="102" height="92" rx="8" fill="none" stroke="#a855f7" strokeWidth="1.6" className="pf-prod-pulse-1" />
                  <rect x="10" y="10" width="82" height="40" rx="5" fill="#a855f7" fillOpacity="0.16" />
                  <circle cx="51" cy="30" r="11" fill="#c084fc" fillOpacity="0.38" />
                  <rect x="10" y="58" width="60" height="5" rx="2.5" fill="#ececf4" fillOpacity="0.82" />
                  <rect x="10" y="69" width="40" height="5" rx="2.5" fill="#c084fc" />
                  <rect x="68" y="67" width="24" height="14" rx="4" fill="#22c55e" fillOpacity="0.22" stroke="#22c55e" strokeOpacity="0.55" />
                </g>
                <g transform="translate(149, 128)">
                  <rect width="102" height="92" rx="8" fill="#11111c" stroke="#26263b" />
                  <rect width="102" height="92" rx="8" fill="none" stroke="#38bdf8" strokeWidth="1.6" className="pf-prod-pulse-2" />
                  <rect x="10" y="10" width="82" height="40" rx="5" fill="#38bdf8" fillOpacity="0.15" />
                  <rect x="38" y="20" width="26" height="20" rx="4" fill="#7dd3fc" fillOpacity="0.38" />
                  <rect x="10" y="58" width="66" height="5" rx="2.5" fill="#ececf4" fillOpacity="0.82" />
                  <rect x="10" y="69" width="42" height="5" rx="2.5" fill="#7dd3fc" />
                  <rect x="68" y="67" width="24" height="14" rx="4" fill="#22c55e" fillOpacity="0.22" stroke="#22c55e" strokeOpacity="0.55" />
                </g>
                <g transform="translate(264, 128)">
                  <rect width="102" height="92" rx="8" fill="#11111c" stroke="#26263b" />
                  <rect width="102" height="92" rx="8" fill="none" stroke="#34d399" strokeWidth="1.6" className="pf-prod-pulse-3" />
                  <rect x="10" y="10" width="82" height="40" rx="5" fill="#10b981" fillOpacity="0.15" />
                  <path d="M51 19 L62 39 L40 39 Z" fill="#6ee7b7" fillOpacity="0.38" />
                  <rect x="10" y="58" width="54" height="5" rx="2.5" fill="#ececf4" fillOpacity="0.82" />
                  <rect x="10" y="69" width="44" height="5" rx="2.5" fill="#6ee7b7" />
                  <rect x="68" y="67" width="24" height="14" rx="4" fill="#22c55e" fillOpacity="0.22" stroke="#22c55e" strokeOpacity="0.55" />
                </g>

                {/* Product row 2 revealed while auto-scrolling */}
                <g transform="translate(34, 232)">
                  <rect width="158" height="46" rx="8" fill="#11111c" stroke="#26263b" />
                  <rect x="12" y="12" width="24" height="22" rx="5" fill="#a855f7" fillOpacity="0.2" />
                  <rect x="46" y="14" width="72" height="5" rx="2.5" fill="#ececf4" fillOpacity="0.8" />
                  <rect x="46" y="25" width="44" height="4" rx="2" fill="#c084fc" fillOpacity="0.7" />
                </g>
                <g transform="translate(208, 232)">
                  <rect width="158" height="46" rx="8" fill="#11111c" stroke="#26263b" />
                  <rect x="12" y="12" width="24" height="22" rx="5" fill="#10b981" fillOpacity="0.2" />
                  <rect x="46" y="14" width="76" height="5" rx="2.5" fill="#ececf4" fillOpacity="0.8" />
                  <rect x="46" y="25" width="48" height="4" rx="2" fill="#6ee7b7" fillOpacity="0.7" />
                </g>

                {/* Animated Mouse Pointer gliding to click "BELI VIA WA" */}
                <g className="pf-web-cursor">
                  <path
                    d="M0 0L0 14L4 10.5L7.2 15.5L9.4 14.2L6.2 9.2L11.5 9L0 0Z"
                    fill="#ffffff"
                    stroke="#07070d"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                </g>
              </g>
            </g>
          </svg>
        </div>
      );

    case 'poster-logo':
      return (
        <div className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#232336] bg-[#08080f]`}>
          <svg viewBox="0 0 400 250" className="w-full h-full block" aria-hidden="true">
            <defs>
              <linearGradient id="pstBg" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#0f172a" />
                <stop offset="1" stopColor="#1e1b4b" />
              </linearGradient>
              <linearGradient id="pstAccent" x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#22d3ee" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="pfLogoSheen" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <pattern id="pstDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#38bdf8" fillOpacity="0.18" />
              </pattern>
              <clipPath id="pfLogoClip">
                <rect x="0" y="0" width="180" height="72" rx="10" />
              </clipPath>
            </defs>
            <rect width="400" height="250" fill="#07070d" />
            <rect width="400" height="250" fill="url(#pstDots)" />

            {/* Left: Floating A4 Event Poster Mockup */}
            <g className="pf-poster-float">
              <g transform="translate(26, 18) rotate(-1.5 72 106)">
                <rect width="144" height="212" rx="9" fill="url(#pstBg)" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.4" />
                <rect x="14" y="16" width="54" height="14" rx="7" fill="url(#pstAccent)" />
                <text x="41" y="25.5" textAnchor="middle" fill="#07070d" fontSize="7" fontWeight="800" fontFamily="sans-serif">
                  EVENT A4
                </text>
                <circle cx="118" cy="24" r="13" fill="#22d3ee" fillOpacity="0.15" stroke="#22d3ee" strokeOpacity="0.45" />
                <text x="14" y="68" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="sans-serif" letterSpacing="-0.5">
                  BAZAR
                </text>
                <text x="14" y="92" fill="#67e8f9" fontSize="22" fontWeight="800" fontFamily="sans-serif" letterSpacing="-0.5">
                  KREATIF
                </text>
                <line x1="14" y1="106" x2="130" y2="106" stroke="url(#pstAccent)" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="14" y="120" width="116" height="46" rx="6" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.14" />
                <rect x="24" y="132" width="64" height="5" rx="2.5" fill="#ececf4" fillOpacity="0.86" />
                <rect x="24" y="143" width="88" height="4" rx="2" fill="#9a9ab3" fillOpacity="0.65" />
                <rect x="24" y="153" width="54" height="4" rx="2" fill="#67e8f9" fillOpacity="0.8" />
                <rect x="14" y="180" width="116" height="18" rx="5" fill="#ececf4" />
                <rect x="40" y="187" width="64" height="4" rx="2" fill="#07070d" />
              </g>
            </g>

            {/* Right: Floating Logo Identity Swatches with Shimmer Sweep & Sequential Palette Dots */}
            <g className="pf-logo-float">
              <g transform="translate(194, 22)">
                {/* Dark mode logo mark with light sweep */}
                <rect width="180" height="72" rx="10" fill="#000000" stroke="#2c2c44" />
                <line x1="90" y1="10" x2="90" y2="62" stroke="#ffffff" strokeOpacity="0.06" strokeDasharray="3 3" />
                <path d="M62 18h14l14 30 14-30h14l-21 40H83L62 18z" fill="#ffffff" />
                <text x="146" y="40" fill="#9a9ab3" fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">DARK</text>
                <g clipPath="url(#pfLogoClip)">
                  <rect
                    x="-60"
                    y="-10"
                    width="48"
                    height="96"
                    fill="url(#pfLogoSheen)"
                    className="pf-logo-shimmer"
                  />
                </g>

                {/* Light mode logo mark */}
                <rect y="84" width="180" height="66" rx="10" fill="#f4f4fa" stroke="#d4d4e8" />
                <path d="M62 98h14l14 28 14-28h14l-21 38H83L62 98z" fill="#07070d" />
                <text x="142" y="120" fill="#52526b" fontSize="6.5" fontFamily="monospace" letterSpacing="1.2">LIGHT</text>

                {/* Palette & PNG spec bar with sequential soft pulse */}
                <rect y="162" width="180" height="44" rx="9" fill="#11111c" stroke="#232336" />
                <circle cx="24" cy="184" r="9.5" fill="#000000" stroke="#5c5c7a" className="pf-swatch-1" />
                <circle cx="48" cy="184" r="9.5" fill="#ffffff" stroke="#d4d4e8" className="pf-swatch-2" />
                <circle cx="72" cy="184" r="9.5" fill="#a855f7" className="pf-swatch-3" />
                <circle cx="96" cy="184" r="9.5" fill="#38bdf8" className="pf-swatch-4" />
                <text x="140" y="182" textAnchor="middle" fill="#ececf4" fontSize="7" fontFamily="monospace" fontWeight="700">PNG · JPG</text>
                <text x="140" y="192" textAnchor="middle" fill="#9a9ab3" fontSize="6" fontFamily="monospace">HIGH-RES</text>
              </g>
            </g>
          </svg>
        </div>
      );

    case 'cisco':
      return (
        <div className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#232336] bg-[#08080f]`}>
          <svg viewBox="0 0 400 250" className="w-full h-full block" aria-hidden="true">
            <defs>
              <pattern id="cscGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0L0 0 0 20" fill="none" stroke="#10b981" strokeOpacity="0.08" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="400" height="250" fill="#060c0f" />
            <rect width="400" height="250" fill="url(#cscGrid)" />

            {/* Connection cables */}
            <line x1="200" y1="54" x2="120" y2="108" stroke="#34d399" strokeOpacity="0.7" strokeWidth="2" />
            <line x1="200" y1="54" x2="280" y2="108" stroke="#34d399" strokeOpacity="0.7" strokeWidth="2" />
            <line x1="120" y1="108" x2="280" y2="108" stroke="#38bdf8" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="120" y1="108" x2="72" y2="178" stroke="#34d399" strokeOpacity="0.65" strokeWidth="1.8" />
            <line x1="120" y1="108" x2="156" y2="178" stroke="#34d399" strokeOpacity="0.65" strokeWidth="1.8" />
            <line x1="280" y1="108" x2="244" y2="178" stroke="#34d399" strokeOpacity="0.65" strokeWidth="1.8" />
            <line x1="280" y1="108" x2="328" y2="178" stroke="#34d399" strokeOpacity="0.65" strokeWidth="1.8" />

            {/* Flowing Data Packet Dots (GPU translate3d) */}
            <circle cx="0" cy="0" r="3.6" fill="#4ade80" className="pf-pkt-r-sw1" />
            <circle cx="0" cy="0" r="3.6" fill="#38bdf8" className="pf-pkt-r-sw2" />
            <circle cx="0" cy="0" r="3.3" fill="#7dd3fc" className="pf-pkt-sw-trunk" />
            <circle cx="0" cy="0" r="3" fill="#6ee7b7" className="pf-pkt-sw1-pc1" />
            <circle cx="0" cy="0" r="3" fill="#4ade80" className="pf-pkt-sw1-pc2" />
            <circle cx="0" cy="0" r="3" fill="#38bdf8" className="pf-pkt-sw2-pc3" />
            <circle cx="0" cy="0" r="3" fill="#4ade80" className="pf-pkt-sw2-dhcp" />

            {/* Core Router */}
            <circle cx="200" cy="48" r="22" fill="#0e2220" stroke="#34d399" strokeWidth="2" />
            <text x="200" y="51" textAnchor="middle" fill="#a7f3d0" fontSize="8" fontFamily="monospace" fontWeight="700">R-CORE</text>
            <circle cx="216" cy="34" r="3" fill="#4ade80" className="pf-led-1" />

            {/* Switch Left */}
            <rect x="88" y="96" width="64" height="24" rx="5" fill="#0d1b26" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="120" y="111" textAnchor="middle" fill="#bae6fd" fontSize="8" fontFamily="monospace" fontWeight="700">SW-1</text>
            <circle cx="96" cy="102" r="2.2" fill="#4ade80" className="pf-led-2" />

            {/* Switch Right */}
            <rect x="248" y="96" width="64" height="24" rx="5" fill="#0d1b26" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="280" y="111" textAnchor="middle" fill="#bae6fd" fontSize="8" fontFamily="monospace" fontWeight="700">SW-2</text>
            <circle cx="304" cy="102" r="2.2" fill="#4ade80" className="pf-led-3" />

            {/* End Devices with blinking link LEDs */}
            {[
              { x: 52, label: 'PC-1', led: 'pf-led-1' },
              { x: 136, label: 'PC-2', led: 'pf-led-2' },
              { x: 224, label: 'PC-3', led: 'pf-led-3' },
              { x: 308, label: 'DHCP', led: 'pf-led-1' },
            ].map((node) => (
              <g key={node.label} transform={`translate(${node.x}, 168)`}>
                <rect width="40" height="28" rx="4" fill="#111922" stroke="#34d399" strokeOpacity="0.7" strokeWidth="1.4" />
                <text x="20" y="17" textAnchor="middle" fill="#d1fae5" fontSize="7" fontFamily="monospace" fontWeight="600">
                  {node.label}
                </text>
                <circle cx="33" cy="6" r="2" fill="#4ade80" className={node.led} />
                <line x1="12" y1="33" x2="28" y2="33" stroke="#34d399" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
              </g>
            ))}

            {/* Status badges */}
            <rect x="22" y="214" width="78" height="20" rx="5" fill="#10b981" fillOpacity="0.16" stroke="#34d399" strokeOpacity="0.5" />
            <text x="61" y="227" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="monospace" fontWeight="700">VLAN 10 OK</text>
            <rect x="108" y="214" width="78" height="20" rx="5" fill="#38bdf8" fillOpacity="0.16" stroke="#38bdf8" strokeOpacity="0.5" />
            <text x="147" y="227" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace" fontWeight="700">VLAN 20 OK</text>
            <rect x="288" y="214" width="90" height="20" rx="5" fill="#11111c" stroke="#263638" />
            <text x="333" y="227" textAnchor="middle" fill="#ececf4" fontSize="8" fontFamily="monospace">PING: 0% LOSS</text>
          </svg>
        </div>
      );

    case 'animasi':
    default:
      return <AnimasiScenePlayer large={large} />;
  }
};
