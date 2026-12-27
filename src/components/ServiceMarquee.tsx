import React from 'react';

const MARQUEE_ITEMS = [
  '⚡ Web Portofolio & Dagangan',
  '🎨 Desain Poster & Logo',
  '🌐 Tugas Jaringan Cisco',
  '🎬 Animasi Roblox & TheoTown',
  '🎮 Joki AFK Roblox',
];

export const ServiceMarquee: React.FC = () => (
  <div className="marquee-shell" aria-label="Ringkasan layanan VOUMZ Digital Store">
    <div className="marquee-track">
      {/* First pass */}
      <div className="marquee-group">
        {MARQUEE_ITEMS.map((item, idx) => (
          <React.Fragment key={`a-${idx}`}>
            <span className="marquee-item">{item}</span>
            <span className="marquee-sep" aria-hidden="true">•</span>
          </React.Fragment>
        ))}
      </div>
      {/* Seamless duplicate pass */}
      <div className="marquee-group" aria-hidden="true">
        {MARQUEE_ITEMS.map((item, idx) => (
          <React.Fragment key={`b-${idx}`}>
            <span className="marquee-item">{item}</span>
            <span className="marquee-sep">•</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  </div>
);
