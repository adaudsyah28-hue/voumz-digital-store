import React, { useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface AnimasiScenePlayerProps {
  large?: boolean;
}

/**
 * Pure SVG + CSS GPU-accelerated animated Roblox & TheoTown city scene.
 * Zero external MP4 files, true Play/Pause via animation-play-state.
 */
export const AnimasiScenePlayer: React.FC<AnimasiScenePlayerProps> = ({ large = false }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  const handleTogglePlay = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsPlaying((prev) => !prev);
  };

  const handleKeyStop = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  const heightClass = large ? 'aspect-[16/9]' : 'aspect-[16/10]';

  return (
    <div
      className={`anim-scene-root relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#232336] bg-[#0b071a] select-none ${
        isPlaying ? 'is-playing' : 'is-paused'
      }`}
    >
      {/* Pure SVG Isometric/Blocky City Stage */}
      <svg
        viewBox="0 0 400 225"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="animSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#140933" />
            <stop offset="52%" stopColor="#2e1866" />
            <stop offset="86%" stopColor="#4c1d73" />
            <stop offset="100%" stopColor="#18122b" />
          </linearGradient>
          <radialGradient id="animMoonGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Dusk / Night Sky */}
        <rect width="400" height="225" fill="url(#animSkyGrad)" />

        {/* Twinkling Stars */}
        <g>
          <circle cx="38" cy="28" r="1.4" fill="#ffffff" className="anim-star-a" />
          <circle cx="96" cy="19" r="1.1" fill="#e9d5ff" className="anim-star-b" />
          <circle cx="158" cy="34" r="1.5" fill="#bae6fd" className="anim-star-a" />
          <circle cx="232" cy="22" r="1.2" fill="#ffffff" className="anim-star-b" />
          <circle cx="288" cy="40" r="1.6" fill="#e9d5ff" className="anim-star-a" />
          <circle cx="364" cy="26" r="1.2" fill="#ffffff" className="anim-star-b" />
        </g>

        {/* Glowing Moon */}
        <circle cx="326" cy="48" r="28" fill="url(#animMoonGlow)" />
        <circle cx="326" cy="48" r="11" fill="#fef3c7" />

        {/* Drifting Blocky Clouds (GPU translate3d) */}
        <g className="anim-cloud-slow">
          <g transform="translate(0, 32)" fill="#c4b5fd" fillOpacity="0.22">
            <rect x="0" y="6" width="44" height="10" rx="2" />
            <rect x="8" y="0" width="24" height="8" rx="2" />
          </g>
          <g transform="translate(220, 48)" fill="#bae6fd" fillOpacity="0.18">
            <rect x="0" y="5" width="52" height="9" rx="2" />
            <rect x="12" y="0" width="28" height="7" rx="2" />
          </g>
        </g>

        <g className="anim-cloud-fast">
          <g transform="translate(90, 22)" fill="#e9d5ff" fillOpacity="0.2">
            <rect x="0" y="5" width="36" height="8" rx="2" />
            <rect x="10" y="0" width="16" height="6" rx="2" />
          </g>
        </g>

        {/* Background Skyline Silhouettes (TheoTown stepped blocks) */}
        <g fill="#1b1138" stroke="#4c1d95" strokeOpacity="0.25" strokeWidth="1">
          <rect x="8" y="96" width="34" height="74" />
          <rect x="46" y="72" width="40" height="98" />
          <rect x="92" y="108" width="30" height="62" />
          <rect x="152" y="64" width="48" height="106" />
          <rect x="206" y="88" width="36" height="82" />
          <rect x="268" y="74" width="46" height="96" />
          <rect x="320" y="98" width="34" height="72" />
          <rect x="358" y="80" width="36" height="90" />
        </g>

        {/* Foreground Isometric-Look Block Buildings with Glowing Windows */}
        {/* Tower 1 */}
        <g transform="translate(22, 86)">
          <rect width="46" height="84" fill="#141126" stroke="#a855f7" strokeOpacity="0.35" strokeWidth="1" />
          <polygon points="46,0 54,6 54,84 46,84" fill="#0d0a1b" />
          <rect x="8" y="10" width="8" height="8" fill="#fde047" className="anim-win-pulse" />
          <rect x="22" y="10" width="8" height="8" fill="#38bdf8" fillOpacity="0.7" />
          <rect x="8" y="26" width="8" height="8" fill="#38bdf8" fillOpacity="0.55" />
          <rect x="22" y="26" width="8" height="8" fill="#fde047" fillOpacity="0.85" />
          <rect x="8" y="42" width="8" height="8" fill="#c084fc" className="anim-win-pulse-b" />
          <rect x="22" y="42" width="8" height="8" fill="#fde047" fillOpacity="0.6" />
          <rect x="10" y="58" width="20" height="8" fill="#22d3ee" fillOpacity="0.4" />
        </g>

        {/* Tower 2 (Center Landmark) */}
        <g transform="translate(114, 58)">
          <rect x="20" y="-12" width="2" height="12" fill="#a855f7" />
          <circle cx="21" cy="-13" r="2.2" fill="#f43f5e" className="anim-win-pulse" />
          <rect width="44" height="112" fill="#16142e" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1" />
          <polygon points="44,0 52,7 52,112 44,112" fill="#0e0c1f" />
          <rect x="8" y="12" width="10" height="7" fill="#38bdf8" className="anim-win-pulse-b" />
          <rect x="24" y="12" width="10" height="7" fill="#fde047" fillOpacity="0.85" />
          <rect x="8" y="28" width="10" height="7" fill="#fde047" fillOpacity="0.7" />
          <rect x="24" y="28" width="10" height="7" fill="#c084fc" fillOpacity="0.8" />
          <rect x="8" y="44" width="10" height="7" fill="#fde047" fillOpacity="0.85" />
          <rect x="24" y="44" width="10" height="7" fill="#38bdf8" className="anim-win-pulse" />
          <rect x="8" y="60" width="26" height="6" fill="#a855f7" fillOpacity="0.6" />
          <rect x="8" y="76" width="10" height="7" fill="#38bdf8" fillOpacity="0.6" />
          <rect x="24" y="76" width="10" height="7" fill="#fde047" fillOpacity="0.75" />
        </g>

        {/* Tower 3 */}
        <g transform="translate(226, 78)">
          <rect width="54" height="92" fill="#131229" stroke="#a855f7" strokeOpacity="0.32" strokeWidth="1" />
          <polygon points="54,0 62,6 62,92 54,92" fill="#0b0a18" />
          <rect x="10" y="12" width="8" height="9" fill="#fde047" fillOpacity="0.82" />
          <rect x="24" y="12" width="8" height="9" fill="#38bdf8" className="anim-win-pulse" />
          <rect x="38" y="12" width="8" height="9" fill="#c084fc" fillOpacity="0.65" />
          <rect x="10" y="30" width="8" height="9" fill="#38bdf8" fillOpacity="0.55" />
          <rect x="24" y="30" width="8" height="9" fill="#fde047" className="anim-win-pulse-b" />
          <rect x="38" y="30" width="8" height="9" fill="#38bdf8" fillOpacity="0.7" />
          <rect x="10" y="48" width="22" height="7" fill="#34d399" fillOpacity="0.48" />
        </g>

        {/* Tower 4 */}
        <g transform="translate(316, 94)">
          <rect width="48" height="76" fill="#17132c" stroke="#38bdf8" strokeOpacity="0.34" strokeWidth="1" />
          <rect x="8" y="10" width="9" height="8" fill="#fde047" className="anim-win-pulse" />
          <rect x="24" y="10" width="9" height="8" fill="#c084fc" fillOpacity="0.8" />
          <rect x="8" y="26" width="9" height="8" fill="#38bdf8" fillOpacity="0.75" />
          <rect x="24" y="26" width="9" height="8" fill="#fde047" fillOpacity="0.6" />
          <rect x="8" y="42" width="25" height="7" fill="#38bdf8" fillOpacity="0.4" />
        </g>

        {/* Sidewalk Strip */}
        <rect x="0" y="164" width="400" height="10" fill="#2a2844" />
        <line x1="0" y1="164" x2="400" y2="164" stroke="#64748b" strokeOpacity="0.4" strokeWidth="1" />

        {/* Street Lamps */}
        {[78, 198, 304].map((lx) => (
          <g key={lx}>
            <rect x={lx} y="142" width="2.5" height="22" fill="#475569" />
            <rect x={lx - 3} y="140" width="8.5" height="3.5" rx="1" fill="#fde68a" />
            <circle cx={lx + 1.2} cy="145" r="9" fill="#fde68a" fillOpacity="0.14" />
          </g>
        ))}

        {/* Blocky Roblox-Style Avatar Walking on Sidewalk (GPU translate3d) */}
        <g className="anim-avatar-walk">
          <g transform="translate(0, 146)">
            {/* Head */}
            <rect x="3" y="0" width="8" height="7" rx="1.5" fill="#fde047" />
            {/* Torso */}
            <rect x="2" y="7" width="10" height="7" rx="1" fill="#38bdf8" />
            {/* Legs */}
            <rect x="2.5" y="14" width="3.5" height="5" fill="#1e293b" />
            <rect x="8" y="14" width="3.5" height="5" fill="#1e293b" />
          </g>
        </g>

        {/* Asphalt Road */}
        <rect x="0" y="174" width="400" height="51" fill="#0d0f1a" />
        <line x1="0" y1="174" x2="400" y2="174" stroke="#334155" strokeWidth="1.5" />
        {/* Dashed Road Lane Marker */}
        <line
          x1="0"
          y1="194"
          x2="400"
          y2="194"
          stroke="#cbd5e1"
          strokeOpacity="0.4"
          strokeWidth="2"
          strokeDasharray="16 14"
        />

        {/* Vehicle 1: Cyan/Purple Blocky Van Moving Right */}
        <g className="anim-car-right">
          <g transform="translate(0, 174)">
            {/* Headlight cone */}
            <polygon points="36,11 58,6 58,18 36,15" fill="#fef08a" fillOpacity="0.22" />
            {/* Body */}
            <rect x="0" y="2" width="36" height="14" rx="2.5" fill="#38bdf8" />
            <rect x="22" y="5" width="11" height="6" rx="1" fill="#e0f2fe" />
            <rect x="4" y="5" width="14" height="6" rx="1" fill="#0c4a6e" />
            {/* Tail light */}
            <rect x="0" y="8" width="2.5" height="4" fill="#f43f5e" />
            {/* Wheels */}
            <circle cx="8" cy="17" r="3.5" fill="#020617" stroke="#94a3b8" strokeWidth="1.2" />
            <circle cx="28" cy="17" r="3.5" fill="#020617" stroke="#94a3b8" strokeWidth="1.2" />
          </g>
        </g>

        {/* Vehicle 2: Violet Blocky Car Moving Left */}
        <g className="anim-car-left">
          <g transform="translate(0, 187)">
            {/* Headlight cone */}
            <polygon points="0,9 -20,4 -20,16 0,13" fill="#fef08a" fillOpacity="0.2" />
            {/* Body */}
            <rect x="0" y="4" width="30" height="10" rx="2.5" fill="#a855f7" />
            <rect x="6" y="0" width="18" height="6" rx="1.5" fill="#c084fc" />
            <rect x="8" y="2" width="7" height="4" fill="#e9d5ff" />
            {/* Tail light */}
            <rect x="28" y="7" width="2.5" height="3.5" fill="#f43f5e" />
            {/* Wheels */}
            <circle cx="7" cy="15" r="3.2" fill="#020617" stroke="#cbd5e1" strokeWidth="1.1" />
            <circle cx="23" cy="15" r="3.2" fill="#020617" stroke="#cbd5e1" strokeWidth="1.1" />
          </g>
        </g>
      </svg>

      {/* Top Spec & Status Badges */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#07070d]/80 border border-white/15 text-[10px] font-mono font-bold text-[#ececf4]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isPlaying ? 'bg-[#34d399]' : 'bg-[#f59e0b]'
            }`}
          />
          {isPlaying ? '1080p · 60fps' : 'PAUSED'}
        </span>
      </div>

      {/* Interactive Center Play/Pause Button (stops card modal click propagation) */}
      <button
        type="button"
        onClick={handleTogglePlay}
        onKeyDown={handleKeyStop}
        aria-label={isPlaying ? 'Jeda simulasi animasi' : 'Putar simulasi animasi'}
        aria-pressed={isPlaying}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-200 ${
          large ? 'w-14 h-14' : 'w-12 h-12'
        } ${
          isPlaying
            ? 'bg-[#07070d]/45 border-white/25 text-white/85 opacity-75 hover:opacity-100 hover:bg-[#07070d]/75 hover:scale-105'
            : 'bg-[#07070d]/80 border-[#c084fc]/80 text-white opacity-100 shadow-[0_0_24px_rgba(168,85,247,0.45)] hover:scale-105'
        }`}
      >
        {isPlaying ? (
          <Pause className={large ? 'w-6 h-6 fill-current' : 'w-5 h-5 fill-current'} aria-hidden="true" />
        ) : (
          <Play
            className={`${large ? 'w-6 h-6' : 'w-5 h-5'} fill-current translate-x-[1px]`}
            aria-hidden="true"
          />
        )}
      </button>

      {/* Bottom Video Player Control Bar */}
      <div
        className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-[#07070d]/90 border-t border-white/10 flex items-center gap-2.5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleTogglePlay}
          onKeyDown={handleKeyStop}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="w-6 h-6 rounded-md bg-white/[0.06] hover:bg-[#a855f7]/25 border border-white/10 text-white inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
          ) : (
            <Play className="w-3 h-3 fill-current translate-x-[0.5px]" aria-hidden="true" />
          )}
        </button>

        {/* Synced Looping Purple Timeline Progress Bar */}
        <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
          <div className="anim-timeline-fill h-full w-full" />
        </div>
      </div>
    </div>
  );
};
