import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Calculator, Minus, Plus, RotateCcw, Check } from 'lucide-react';
import {
  SERVICES,
  STORE_CONTACT,
  formatRupiah,
  buildWhatsAppUrl,
} from '../data/catalog';
import { ServiceIcon, WhatsAppIcon } from './BrandIcons';

interface CalculatorRule {
  unitLabel: string;
  unitShort: string;
  min: number;
  max: number;
  defaultQty: number;
  extraUnitPrice: number;
  isLinear: boolean;
}

interface AddOnOption {
  id: string;
  label: string;
  description: string;
  price: number;
}

const CALCULATOR_RULES: Record<string, CalculatorRule> = {
  katalog: {
    unitLabel: 'Jumlah Paket Produk / Halaman',
    unitShort: 'paket',
    min: 1,
    max: 5,
    defaultQty: 1,
    extraUnitPrice: 25000,
    isLinear: false,
  },
  porto: {
    unitLabel: 'Jumlah Halaman / Bagian',
    unitShort: 'halaman',
    min: 1,
    max: 5,
    defaultQty: 1,
    extraUnitPrice: 15000,
    isLinear: false,
  },
  poster: {
    unitLabel: 'Jumlah Poster',
    unitShort: 'poster',
    min: 1,
    max: 10,
    defaultQty: 1,
    extraUnitPrice: 10000,
    isLinear: true,
  },
  logo: {
    unitLabel: 'Jumlah Konsep Logo',
    unitShort: 'konsep',
    min: 1,
    max: 5,
    defaultQty: 1,
    extraUnitPrice: 15000,
    isLinear: true,
  },
  cisco: {
    unitLabel: 'Jumlah Tugas / Topologi',
    unitShort: 'tugas',
    min: 1,
    max: 5,
    defaultQty: 1,
    extraUnitPrice: 15000,
    isLinear: true,
  },
  animasi: {
    unitLabel: 'Jumlah Klip Video (15–30 dtk)',
    unitShort: 'klip',
    min: 1,
    max: 5,
    defaultQty: 1,
    extraUnitPrice: 25000,
    isLinear: true,
  },
  afk: {
    unitLabel: 'Durasi Standby AFK Roblox',
    unitShort: 'jam',
    min: 1,
    max: 24,
    defaultQty: 3,
    extraUnitPrice: 5000,
    isLinear: true,
  },
};

const GENERAL_ADDONS: AddOnOption[] = [
  {
    id: 'express',
    label: '⚡ Pengerjaan Ekspres / Prioritas',
    description: 'Masuk antrean utama & estimasi selesai lebih cepat.',
    price: 15000,
  },
  {
    id: 'source-file',
    label: '📁 File Mentah / Source Code',
    description: 'Bonus file sumber rapi beserta panduan singkat.',
    price: 15000,
  },
  {
    id: 'extra-revision',
    label: '✨ Revisi Ekstra',
    description: 'Tambahan kuota penyesuaian detail di luar revisi standar.',
    price: 10000,
  },
];

const AFK_ADDONS: AddOnOption[] = [
  {
    id: 'priority-slot',
    label: '⚡ Prioritas Slot Server',
    description: 'Sesi langsung dimulai pada antrean terdepan.',
    price: 10000,
  },
  {
    id: 'hourly-report',
    label: '📸 Laporan Screenshot Berkala',
    description: 'Update progres lebih sering langsung via WhatsApp.',
    price: 5000,
  },
];

/**
 * Lightweight 60fps number tween so price updates feel smooth and responsive.
 */
function useAnimatedNumber(target: number, durationMs = 280): number {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || currentRef.current === target) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    const from = currentRef.current;
    const diff = target - from;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round((from + diff * eased) / 500) * 500;
      const value = progress === 1 ? target : next;
      currentRef.current = value;
      setDisplay(value);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return display;
}

export const PriceCalculator: React.FC = () => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('katalog');
  const [quantity, setQuantity] = useState<number>(CALCULATOR_RULES.katalog.defaultQty);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  const service = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0],
    [selectedServiceId]
  );

  const rule = CALCULATOR_RULES[service.id] ?? CALCULATOR_RULES.katalog;
  const availableAddons = service.id === 'afk' ? AFK_ADDONS : GENERAL_ADDONS;

  const handleSelectService = (id: string) => {
    setSelectedServiceId(id);
    const nextRule = CALCULATOR_RULES[id] ?? CALCULATOR_RULES.katalog;
    setQuantity(nextRule.defaultQty);
    setSelectedAddonIds([]);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setQuantity(rule.defaultQty);
    setSelectedAddonIds([]);
  };

  const baseSubtotal = rule.isLinear ? service.priceFrom * quantity : service.priceFrom;
  const extraQty = Math.max(0, quantity - 1);
  const extraSubtotal = rule.isLinear ? 0 : extraQty * rule.extraUnitPrice;

  const activeAddons = useMemo(
    () => availableAddons.filter((a) => selectedAddonIds.includes(a.id)),
    [availableAddons, selectedAddonIds]
  );

  const addonsTotal = useMemo(
    () => activeAddons.reduce((sum, a) => sum + a.price, 0),
    [activeAddons]
  );

  const estimatedTotal = baseSubtotal + extraSubtotal + addonsTotal;
  const animatedTotal = useAnimatedNumber(estimatedTotal);

  const waMessage = useMemo(() => {
    const lines = [
      `Halo Admin ${STORE_CONTACT.brandName}, saya mau order sesuai estimasi berikut:`,
      '',
      `Layanan: ${service.name}`,
      `Jumlah / Durasi: ${quantity} ${rule.unitShort}`,
    ];
    if (activeAddons.length > 0) {
      lines.push(
        `Add-on: ${activeAddons.map((a) => `${a.label} (+${formatRupiah(a.price)})`).join(', ')}`
      );
    } else {
      lines.push('Add-on: Standar');
    }
    lines.push(
      `Estimasi Total: ${formatRupiah(estimatedTotal)}`,
      '',
      'Mohon konfirmasi ketersediaan dan detail pembayarannya. Terima kasih!'
    );
    return lines.join('\n');
  }, [service.name, quantity, rule.unitShort, activeAddons, estimatedTotal]);

  const waUrl = useMemo(() => buildWhatsAppUrl(waMessage), [waMessage]);

  return (
    <section id="kalkulator" className="section section-alt">
      <div className="wrap" data-reveal>
        <div className="sec-head">
          <span className="eyebrow">Simulasi Biaya</span>
          <h2>Kalkulator Estimasi Harga</h2>
          <p>
            Pilih layanan, atur jumlah atau durasi, dan cek perkiraan total biaya secara real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Controls Glass Panel */}
          <div data-tone="violet" className="card calc-glass lg:col-span-7 gap-6 min-w-0">
            {/* Step 1: Service Picker Pills */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[13px] font-semibold text-[#ececf4]">
                  1. Pilih Layanan
                </span>
                <span className="text-xs text-[#9a9ab3]">{service.categoryLabel}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SERVICES.map((item) => {
                  const isActive = item.id === service.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectService(item.id)}
                      aria-pressed={isActive}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 min-w-0 ${
                        isActive
                          ? 'border-[#5e6ad2] bg-[#5e6ad2]/12 text-[#f3f4f6]'
                          : 'border-white/[0.07] bg-[#121318] text-[#cbd5e1] hover:border-white/20 hover:text-[#f2f3f7]'
                      }`}
                    >
                      <span
                        className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: item.accentBg,
                          borderColor: `${item.accentColor}40`,
                        }}
                      >
                        <ServiceIcon serviceId={item.id} className="w-4 h-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-semibold truncate">
                          {item.name}
                        </span>
                        <span
                          className={`block text-[11px] price-tabular ${
                            isActive ? 'text-[#d8b4fe]' : 'text-[#9a9ab3]'
                          }`}
                        >
                          {formatRupiah(item.priceFrom)}
                          {item.unitLabel ? ` / ${item.unitLabel}` : ''}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Synchronized Slider & Stepper */}
            <div className="pt-4 border-t border-dashed border-white/[0.07]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label htmlFor="calc-qty-range" className="text-[13px] font-semibold text-[#f3f4f6]">
                  2. {rule.unitLabel}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah"
                    onClick={() => setQuantity((q) => Math.max(rule.min, q - 1))}
                    className="w-8 h-8 rounded-lg border border-white/[0.07] bg-[#1f222c] hover:border-white/20 text-[#f2f3f7] inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[74px] text-center text-sm font-bold text-[#f3f4f6] price-tabular">
                    {quantity} {rule.unitShort}
                  </span>
                  <button
                    type="button"
                    aria-label="Tambah jumlah"
                    onClick={() => setQuantity((q) => Math.min(rule.max, q + 1))}
                    className="w-8 h-8 rounded-lg border border-white/[0.07] bg-[#1f222c] hover:border-white/20 text-[#f2f3f7] inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <input
                id="calc-qty-range"
                type="range"
                min={rule.min}
                max={rule.max}
                step={1}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="calc-range w-full"
              />
              <div className="flex justify-between gap-2 text-[11px] text-[#9a9ab3] mt-1.5 price-tabular">
                <span>
                  {rule.min} {rule.unitShort}
                </span>
                <span className="text-center truncate">
                  {rule.isLinear
                    ? `${formatRupiah(service.priceFrom)} / ${rule.unitShort}`
                    : `Dasar ${formatRupiah(service.priceFrom)} · +${formatRupiah(rule.extraUnitPrice)}`}
                </span>
                <span>
                  {rule.max} {rule.unitShort}
                </span>
              </div>
            </div>

            {/* Step 3: Add-on Checkboxes */}
            <div className="pt-4 border-t border-dashed border-white/[0.07]">
              <span className="block text-[13px] font-semibold text-[#f3f4f6] mb-3">
                3. Add-on Opsional
              </span>
              <div className="grid grid-cols-1 gap-2">
                {availableAddons.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`w-full text-left px-3.5 py-3 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        checked
                          ? 'border-[#5e6ad2] bg-[#5e6ad2]/12'
                          : 'border-white/[0.07] bg-[#121318] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                            checked
                              ? 'bg-[#5e6ad2] border-[#5e6ad2] text-white'
                              : 'border-white/20 bg-transparent'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block text-[13px] font-semibold card-wrap-safe ${
                              checked ? 'text-[#ececf4]' : 'text-[#c8c8dc]'
                            }`}
                          >
                            {addon.label}
                          </span>
                          <span className="block text-xs text-[#9a9ab3] card-wrap-safe">
                            {addon.description}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold price-tabular shrink-0 ${
                          checked ? 'text-[#7dd3fc]' : 'text-[#9a9ab3]'
                        }`}
                      >
                        +{formatRupiah(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Summary Glass Panel */}
          <div data-tone="emerald" className="card calc-glass lg:col-span-5 justify-between gap-5 min-w-0">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg border border-[#38bdf8]/35 bg-[#38bdf8]/12 flex items-center justify-center text-[#7dd3fc] shrink-0">
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7dd3fc]">
                    Ringkasan Biaya
                  </p>
                  <h3 className="text-[17px] leading-tight mt-0.5 card-wrap-safe">
                    Estimasi Real-Time
                  </h3>
                </div>
              </div>

              {/* Line-item breakdown */}
              <div className="rounded-lg border border-white/[0.07] bg-[#121318] p-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#f3f4f6] card-wrap-safe">{service.name}</p>
                    <p className="text-xs text-[#9ca3af] tabular-nums">
                      {rule.isLinear
                        ? `${quantity} ${rule.unitShort} × ${formatRupiah(service.priceFrom)}`
                        : `Paket dasar (1 ${rule.unitShort})`}
                    </p>
                  </div>
                  <span className="font-semibold text-[#f3f4f6] price-tabular shrink-0">
                    {formatRupiah(baseSubtotal)}
                  </span>
                </div>

                {!rule.isLinear && extraQty > 0 && (
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#9ca3af] tabular-nums">
                      Tambahan {extraQty} {rule.unitShort} × {formatRupiah(rule.extraUnitPrice)}
                    </span>
                    <span className="font-semibold text-[#f3f4f6] price-tabular shrink-0">
                      +{formatRupiah(extraSubtotal)}
                    </span>
                  </div>
                )}

                {activeAddons.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#9ca3af] card-wrap-safe">{addon.label}</span>
                    <span className="font-semibold text-[#a5b4fc] price-tabular shrink-0">
                      +{formatRupiah(addon.price)}
                    </span>
                  </div>
                ))}

                <div className="pt-3 border-t border-dashed border-white/[0.07] flex items-baseline justify-between gap-3 flex-wrap">
                  <span className="font-semibold text-[#f3f4f6]">Total Estimasi</span>
                  <span className="font-display text-3xl font-bold text-[#f3f4f6] price-tabular">
                    {formatRupiah(animatedTotal)}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#9ca3af] leading-relaxed card-wrap-safe">
                *Perhitungan ini adalah estimasi awal. Harga akhir menyesuaikan tingkat kesulitan
                dan dikonfirmasi admin ({STORE_CONTACT.whatsappDisplay}) sebelum pengerjaan.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-block"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Order Sesuai Estimasi ke WA</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-ghost btn-block text-[13px]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Hitungan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
