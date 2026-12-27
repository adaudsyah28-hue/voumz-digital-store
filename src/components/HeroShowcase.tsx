import React, { useState, useEffect } from 'react';

const LIVE_NOTIFICATIONS = [
  { label: 'Order Baru Diproses', detail: 'Jasa Web Dagangan' },
  { label: 'Order Baru Diproses', detail: 'Joki AFK Roblox · 4 jam' },
  { label: 'Order Baru Diproses', detail: 'Joki Desain Logo' },
  { label: 'Order Baru Diproses', detail: 'Joki Tugas Cisco (.pkt)' },
  { label: 'Order Baru Diproses', detail: 'Jasa Buat Animasi HD' },
];

export const HeroShowcase: React.FC = () => {
  const [notifIndex, setNotifIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFading(true);
      window.setTimeout(() => {
        setNotifIndex((prev) => (prev + 1) % LIVE_NOTIFICATIONS.length);
        setFading(false);
      }, 260);
    }, 3400);

    return () => window.clearInterval(timer);
  }, []);

  const currentNotif = LIVE_NOTIFICATIONS[notifIndex];

  return (
    <div className="hero-showcase-wrap">
      {/* Main Floating Browser Mockup Card */}
      <div className="hero-float-card">
        {/* Browser Chrome Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.07] bg-[#15171d]">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80" />
          </div>
          <div className="flex-1 max-w-[215px] px-3 py-1 rounded-md bg-[#121318] border border-white/[0.07] text-[10px] text-[#a1a6b5] text-center truncate font-sans">
            voumz-digital-store.vercel.app
          </div>
          <span className="w-5 shrink-0" aria-hidden="true" />
        </div>

        {/* Browser Inner Interactive Wireframe (pure SVG + CSS) */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Mini Hero Preview inside Browser */}
          <div className="rounded-lg border border-white/[0.07] bg-[#121318] p-4 sm:p-5 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-black border border-white/20 text-[9px] font-bold text-white grid place-items-center font-wordmark">
                  V
                </span>
                <span className="text-[11px] font-semibold text-[#f3f4f6]">Web Katalog &amp; Portofolio</span>
              </div>
              <span className="text-[10px] font-medium text-[#818cf8]">Live Preview</span>
            </div>

            <svg viewBox="0 0 280 96" className="w-full h-auto block" aria-hidden="true">
              {/* Top header lines */}
              <rect x="0" y="2" width="128" height="8" rx="4" fill="#f3f4f6" fillOpacity="0.82" />
              <rect x="0" y="16" width="184" height="5" rx="2.5" fill="#9ca3af" fillOpacity="0.45" className="wire-pulse" />
              {/* Mini solid CTA button */}
              <rect x="218" y="4" width="62" height="18" rx="5" fill="#5e6ad2" />
              <rect x="231" y="11" width="36" height="4" rx="2" fill="#ffffff" fillOpacity="0.92" />

              {/* Three mini catalog wireframe cards */}
              <g transform="translate(0, 34)">
                <rect x="0" y="0" width="86" height="60" rx="8" fill="#181a22" stroke="rgba(255,255,255,0.07)" />
                <rect x="10" y="10" width="22" height="22" rx="6" fill="#5e6ad2" fillOpacity="0.18" stroke="#818cf8" strokeOpacity="0.35" />
                <rect x="10" y="40" width="54" height="5" rx="2.5" fill="#f3f4f6" fillOpacity="0.72" />
                <rect x="10" y="49" width="38" height="4" rx="2" fill="#818cf8" fillOpacity="0.65" className="wire-pulse-delay-1" />
              </g>
              <g transform="translate(97, 34)">
                <rect x="0" y="0" width="86" height="60" rx="8" fill="#181a22" stroke="rgba(255,255,255,0.07)" />
                <rect x="10" y="10" width="22" height="22" rx="6" fill="#38bdf8" fillOpacity="0.15" stroke="#38bdf8" strokeOpacity="0.35" />
                <rect x="10" y="40" width="58" height="5" rx="2.5" fill="#f3f4f6" fillOpacity="0.72" />
                <rect x="10" y="49" width="42" height="4" rx="2" fill="#7dd3fc" fillOpacity="0.6" className="wire-pulse-delay-2" />
              </g>
              <g transform="translate(194, 34)">
                <rect x="0" y="0" width="86" height="60" rx="8" fill="#181a22" stroke="rgba(255,255,255,0.07)" />
                <rect x="10" y="10" width="22" height="22" rx="6" fill="#10b981" fillOpacity="0.15" stroke="#34d399" strokeOpacity="0.35" />
                <rect x="10" y="40" width="50" height="5" rx="2.5" fill="#f3f4f6" fillOpacity="0.72" />
                <rect x="10" y="49" width="46" height="4" rx="2" fill="#6ee7b7" fillOpacity="0.6" className="wire-pulse" />
              </g>
            </svg>
          </div>

          {/* Live Server AFK Status Bar */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-[#10b981]/25 bg-[#10b981]/[0.06]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="status-dot-wrap shrink-0" aria-hidden="true">
                <span className="status-dot-ping" />
                <span className="status-dot-core" />
              </span>
              <span className="text-xs font-semibold text-[#d1fae5] truncate">
                Server Joki AFK: Aktif 24 Jam
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#6ee7b7] shrink-0">Stabil</span>
          </div>

          {/* Compact Activity Bars (Cisco / Desain / Animasi) */}
          <div className="grid grid-cols-3 gap-2.5 text-left">
            <div className="px-3 py-2.5 rounded-lg border border-white/[0.07] bg-[#121318]">
              <p className="text-[10px] text-[#9ca3af]">Desain</p>
              <p className="text-xs font-semibold text-[#f3f4f6] mt-0.5">1–2 Hari</p>
            </div>
            <div className="px-3 py-2.5 rounded-lg border border-white/[0.07] bg-[#121318]">
              <p className="text-[10px] text-[#9ca3af]">Cisco .pkt</p>
              <p className="text-xs font-semibold text-[#f3f4f6] mt-0.5">Siap Kumpul</p>
            </div>
            <div className="px-3 py-2.5 rounded-lg border border-white/[0.07] bg-[#121318]">
              <p className="text-[10px] text-[#9ca3af]">Animasi</p>
              <p className="text-xs font-semibold text-[#f3f4f6] mt-0.5">Kualitas HD</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Rotating Order Toast Notification — clear spacing below card so "Animasi" is never covered */}
      <div className="mt-3.5 flex justify-end">
        <div
          aria-live="polite"
          className={`hero-live-toast ${fading ? 'is-fading' : ''}`}
        >
          <span className="hero-toast-check" aria-hidden="true">✓</span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[#f3f4f6] leading-tight">
              {currentNotif.label}
            </p>
            <p className="text-[11px] text-[#9ca3af] leading-tight truncate mt-0.5">
              {currentNotif.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
