import React, { useState, useEffect, useMemo } from 'react';
import { Eye, X, Check } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  PortfolioFilterId,
  PortfolioItem,
} from '../data/portfolio';
import { SERVICES, ServiceItem } from '../data/catalog';
import { PortfolioArtwork } from './PortfolioArtwork';
import { WhatsAppIcon } from './BrandIcons';

interface PortfolioSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectService }) => {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilterId>('semua');
  const [previewItem, setPreviewItem] = useState<PortfolioItem | null>(null);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'semua') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewItem]);

  const handleOrderSimilar = (serviceId: string) => {
    const matched = SERVICES.find((s) => s.id === serviceId);
    setPreviewItem(null);
    if (matched) onSelectService(matched);
  };

  return (
    <section id="portofolio" className="section">
      <div className="wrap" data-reveal>
        <div className="sec-head">
          <span className="eyebrow">Portofolio</span>
          <h2>Galeri Hasil Karya &amp; Portofolio</h2>
          <p>
            Contoh pengerjaan website, poster &amp; identitas logo, simulasi jaringan Cisco, hingga animasi Roblox &amp; TheoTown.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div
            className="tabs"
            role="tablist"
            aria-label="Filter kategori portofolio"
          >
            {PORTFOLIO_FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className="tab"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2x2 Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              data-tone={item.tone}
              role="button"
              tabIndex={0}
              aria-label={`Buka pratinjau ${item.title}`}
              onClick={() => setPreviewItem(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewItem(item);
                }
              }}
              className="card group min-w-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a855f7]"
            >
              <div className="transition-transform duration-300 ease-out group-hover:scale-[1.015]">
                <PortfolioArtwork type={item.artworkType} />
              </div>

              <div className="flex flex-col flex-1 gap-2 min-w-0 mt-1">
                <p className="card-meta">{item.meta}</p>
                <h3 className="text-[19px] card-wrap-safe">{item.title}</h3>
                <p className="sub card-wrap-safe">{item.summary}</p>
              </div>

              <div className="pt-3 mt-auto border-t border-white/[0.07] flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#a5b4fc] price-tabular">
                  {item.priceRef}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.07] bg-[#1f222c] text-xs font-semibold text-[#f2f3f7] group-hover:border-white/20 transition-colors">
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lihat Detail</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Preview Lightbox Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#07080b]/80"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="order-dialog-panel w-full sm:max-w-[700px] max-h-[92vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-dashed border-white/[0.07] shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a5b4fc]">
                  {previewItem.categoryLabel} · {previewItem.duration}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-[#f3f4f6] card-wrap-safe mt-0.5"
                >
                  {previewItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Tutup pratinjau karya"
                className="w-9 h-9 rounded-lg border border-white/[0.07] bg-white/[0.02] text-[#a1a6b5] hover:text-[#f2f3f7] hover:border-white/20 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-5 py-5 space-y-5">
              <PortfolioArtwork type={previewItem.artworkType} large />

              {/* Spec Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {previewItem.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-lg border border-white/[0.07] bg-[#121318] px-3.5 py-2.5"
                  >
                    <p className="text-[11px] text-[#9ca3af]">{spec.label}</p>
                    <p className="text-xs font-semibold text-[#f3f4f6] mt-0.5 card-wrap-safe">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <p className="text-sm text-[#cbd5e1] leading-relaxed card-wrap-safe">
                  {previewItem.description}
                </p>

                <div className="rounded-lg border border-white/[0.07] bg-[#121318] p-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9ca3af]">
                    Spesifikasi &amp; Yang Didapatkan
                  </p>
                  <ul className="space-y-2">
                    {previewItem.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#f3f4f6]">
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#10b981]/15 border border-[#34d399]/40 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-[#34d399]" aria-hidden="true" />
                        </span>
                        <span className="card-wrap-safe">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-white/[0.07] bg-[#15171d] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-[#9ca3af]">Harga referensi:</span>
                <strong className="font-display text-lg font-bold text-[#f3f4f6] price-tabular">
                  {previewItem.priceRef}
                </strong>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() => handleOrderSimilar(previewItem.serviceId)}
                  className="btn btn-primary"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Pesan Model Seperti Ini</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="btn btn-ghost"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
