import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Check, Star, ShoppingCart, Flame } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  SERVICES,
  ServiceItem,
  HERO_STATS,
  BENEFITS,
  ORDER_STEPS,
  TESTIMONIALS,
  FAQ_ITEMS,
  STORE_CONTACT,
  PAYMENT_METHODS,
  formatRupiah,
  buildWhatsAppUrl,
} from './data/catalog';
import { Header } from './components/Header';
import { OrderModal } from './components/OrderModal';
import { LegalModal, LegalDocKey } from './components/LegalModal';
import { FaqAccordion } from './components/FaqAccordion';
import { HeroShowcase } from './components/HeroShowcase';
import { ServiceMarquee } from './components/ServiceMarquee';
import { PriceCalculator } from './components/PriceCalculator';
import { PortfolioSection } from './components/PortfolioSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { useScrollEngine, useCardSpotlight } from './hooks/useMotion';
import {
  VoumzLogo,
  ServiceIcon,
  getServiceTheme,
  WhatsAppIcon,
  InstagramIcon,
  TikTokIcon,
} from './components/BrandIcons';

export default function App() {
  useScrollEngine();
  useCardSpotlight();

  const [activeCategory, setActiveCategory] = useState<CategoryId>('semua');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [cartToast, setCartToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  const [cartItems, setCartItems] = useState<CartEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem('voumz_cart_v1');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('voumz_cart_v1', JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    };
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (service: ServiceItem) => {
    setCartItems((prev) => {
      const existing = prev.find((e) => e.serviceId === service.id);
      if (existing) {
        const maxQty = service.isHourly ? 48 : 20;
        return prev.map((e) =>
          e.serviceId === service.id
            ? { ...e, quantity: Math.min(maxQty, e.quantity + 1) }
            : e
        );
      }
      return [...prev, { serviceId: service.id, quantity: 1 }];
    });

    setRecentlyAddedId(service.id);
    if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    addedTimerRef.current = window.setTimeout(() => setRecentlyAddedId(null), 1300);

    setCartToast(service.name);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setCartToast(null), 2600);
  };

  const handleUpdateCartQty = (serviceId: string, delta: number) => {
    const svc = SERVICES.find((s) => s.id === serviceId);
    const maxQty = svc?.isHourly ? 48 : 20;
    setCartItems((prev) =>
      prev.map((entry) =>
        entry.serviceId === serviceId
          ? { ...entry, quantity: Math.max(1, Math.min(maxQty, entry.quantity + delta)) }
          : entry
      )
    );
  };

  const handleRemoveCartItem = (serviceId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.serviceId !== serviceId));
  };

  const handleClearCart = () => setCartItems([]);

  const filteredServices = useMemo(() => {
    if (activeCategory === 'semua') return SERVICES;
    return SERVICES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleQuickOrder = () => {
    const el = document.getElementById('katalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const directWaUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        `Halo Admin ${STORE_CONTACT.brandName}, saya mau tanya-tanya soal layanannya.`
      ),
    []
  );

  return (
    <div id="top" className="min-h-screen flex flex-col relative isolate">
      <div className="bg-fixed-layer" aria-hidden="true" />
      <ScrollProgressBar />
      <Header
        onQuickOrder={handleQuickOrder}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Section — 2-column split with floating Live Preview Card */}
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap hero-split">
            <div className="hero-copy">
              <span className="hero-badge">⚡ Proses Cepat • 100% Amanah • Bergaransi</span>

              <h1>
                Solusi <span className="grad-text">Web, Desain</span>, Tugas IT &amp; Gaming dalam Satu Tempat
              </h1>

              <p>
                Layanan pembuatan website, desain poster &amp; logo, tugas Cisco, animasi Roblox &amp; TheoTown, hingga joki AFK Roblox. Harga pelajar, mulai{' '}
                <span className="price-tabular font-semibold text-[#ececf4]">{formatRupiah(5000)}</span>.
              </p>

              <div className="hero-actions">
                <a href="#katalog" className="btn btn-primary">
                  Lihat Layanan
                </a>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Chat Admin Sekarang</span>
                </a>
              </div>

              {/* Translucent glass stats strip */}
              <div className="hero-stats" aria-label="Statistik layanan">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="hero-stat">
                    <span className="hero-stat-value">{stat.value}</span>
                    <span className="hero-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>

              <ul className="trust" aria-label="Jaminan layanan">
                {BENEFITS.map((item) => (
                  <li key={item.id}>
                    <Check className="w-4 h-4 text-[#3b82f6] shrink-0" aria-hidden="true" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <HeroShowcase />
          </div>
        </section>

        {/* Infinite Running Service Marquee */}
        <ServiceMarquee />

        {/* Main Services Catalog — Clean Flat 3-Column Grid (all 7 Link 1 services) */}
        <section id="katalog" className="py-9 md:py-11 scroll-mt-[68px] bg-[#121318]">
          <div className="max-w-6xl mx-auto px-4" data-reveal>
            <div className="mb-5">
              <span className="eyebrow">Katalog Layanan</span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-[-0.02em] leading-tight text-[#ececf4] mt-2">
                Tujuh jasa digital, <span className="grad-text">siap bantu sampai beres</span>
              </h2>
              <p className="text-xs md:text-sm text-[#9a9ab3] mt-1.5">
                Bisa pesan satu, bisa digabung dalam satu nota langsung ke WhatsApp.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="mb-5 overflow-x-auto pb-1">
              <div role="tablist" aria-label="Filter kategori layanan" className="tabs">
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category.id)}
                      className="tab"
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Flat Uniform 3-Column Grid; Joki AFK Roblox centered 66.7% on last row / gaming tab */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-stretch">
              {filteredServices.map((item) => {
                const theme = getServiceTheme(item.category);
                const inCartQty = cartItems.find((c) => c.serviceId === item.id)?.quantity ?? 0;
                const justAdded = recentlyAddedId === item.id;
                const isAfk = item.id === 'afk';

                return (
                  <article
                    key={item.id}
                    className={`catalog-card relative overflow-hidden flex flex-col justify-between h-full rounded-xl bg-[#181a22] border min-w-0 transition-colors duration-150 ${
                      isAfk
                        ? 'sm:col-span-2 lg:col-span-4 lg:col-start-2 p-5 sm:p-6'
                        : 'lg:col-span-2 p-4 sm:p-5'
                    } ${
                      item.isFeatured
                        ? 'border-[#5e6ad2]/40 hover:border-[#5e6ad2]/70'
                        : 'border-white/[0.07] hover:border-white/20'
                    }`}
                  >
                    {/* Subtle Roblox stud/block decorative silhouettes (corner only, zero glow) */}
                    {isAfk && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute right-5 bottom-5 hidden sm:flex items-end gap-2.5 opacity-[0.14]"
                      >
                        {/* Secondary tilted 1x1 rounded stud cube */}
                        <svg
                          width="34"
                          height="34"
                          viewBox="0 0 36 36"
                          fill="none"
                          className="-rotate-12 -translate-y-7 text-[#93c5fd]"
                        >
                          <rect
                            x="2"
                            y="2"
                            width="32"
                            height="32"
                            rx="7"
                            fill="#3b82f6"
                            fillOpacity="0.14"
                            stroke="rgba(255,255,255,0.55)"
                            strokeWidth="1.25"
                          />
                          <circle
                            cx="18"
                            cy="18"
                            r="7.5"
                            fill="rgba(255,255,255,0.06)"
                            stroke="currentColor"
                            strokeWidth="1.25"
                          />
                        </svg>

                        {/* Primary 2x2 rounded Roblox stud block */}
                        <svg
                          width="76"
                          height="76"
                          viewBox="0 0 76 76"
                          fill="none"
                          className="rotate-6 text-[#c4b5fd]"
                        >
                          <rect
                            x="2"
                            y="2"
                            width="72"
                            height="72"
                            rx="12"
                            fill="#a855f7"
                            fillOpacity="0.12"
                            stroke="rgba(255,255,255,0.5)"
                            strokeWidth="1.25"
                          />
                          <circle cx="24" cy="24" r="8.5" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeWidth="1.2" />
                          <circle cx="52" cy="24" r="8.5" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeWidth="1.2" />
                          <circle cx="24" cy="52" r="8.5" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeWidth="1.2" />
                          <circle cx="52" cy="52" r="8.5" fill="rgba(255,255,255,0.05)" stroke="currentColor" strokeWidth="1.2" />
                        </svg>
                      </div>
                    )}

                    <div className="relative z-10 flex flex-col">
                      {/* Top row: horizontal alignment of category badge (left) and Terlaris badge (right) */}
                      <div className="flex items-center justify-between gap-2 w-full min-h-[24px]">
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/[0.07] bg-[#1f222c] text-[10px] font-bold uppercase tracking-[0.06em] whitespace-nowrap min-w-0"
                          style={{ color: theme.labelColor }}
                        >
                          <ServiceIcon serviceId={item.id} className="w-3 h-3 shrink-0" />
                          <span className="truncate">{item.categoryLabel}</span>
                        </span>

                        {item.badgeText && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#5e6ad2] text-white text-[10px] font-bold leading-none whitespace-nowrap shrink-0">
                            <Flame className="w-3 h-3 shrink-0 fill-amber-200 text-amber-100" aria-hidden="true" />
                            <span>Terlaris</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-white leading-snug truncate mt-3" title={item.name}>
                        {item.name}
                      </h3>
                      <p
                        className={`text-xs text-slate-400 leading-relaxed line-clamp-2 min-h-[39px] mt-1 ${
                          isAfk ? 'sm:max-w-[78%]' : ''
                        }`}
                      >
                        {item.summary}
                      </p>

                      <div className="flex items-baseline gap-1.5 py-2.5 my-3 border-y border-dashed border-white/10 tabular-nums">
                        <span className="text-[11px] text-slate-400 font-normal whitespace-nowrap">Mulai</span>
                        <span className="font-display text-xl font-bold leading-none text-white whitespace-nowrap">
                          {formatRupiah(item.priceFrom)}
                        </span>
                        {item.unitLabel && (
                          <span className="text-[11px] text-slate-400 font-normal whitespace-nowrap">
                            / {item.unitLabel}
                          </span>
                        )}
                      </div>

                      <ul
                        className={`flex flex-col gap-1.5 text-xs leading-snug text-slate-200 list-none m-0 p-0 ${
                          isAfk ? 'sm:max-w-[68%]' : ''
                        }`}
                      >
                        {item.features.slice(0, 3).map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 mt-[5px] rounded-[1px] rotate-45 bg-[#5e6ad2] shrink-0"
                            />
                            <span className="card-wrap-safe">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`relative z-10 mt-auto pt-4 flex items-center gap-2 ${isAfk ? 'sm:max-w-sm' : ''}`}>
                      <button
                        type="button"
                        onClick={() => setSelectedService(item)}
                        className="h-9 flex-1 inline-flex items-center justify-center gap-1.5 px-3 rounded-lg bg-[#5e6ad2] hover:bg-[#6c77db] text-white text-xs font-semibold active:scale-[0.98] transition cursor-pointer whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>Beli Sekarang</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(item)}
                        aria-label={`Tambah ${item.name} ke keranjang`}
                        className={`h-9 inline-flex items-center justify-center gap-1.5 px-3 rounded-lg border text-xs font-medium active:scale-[0.98] transition cursor-pointer whitespace-nowrap ${
                          justAdded
                            ? 'border-[#34d399]/60 text-[#6ee7b7] bg-[#10b981]/10'
                            : 'border-white/[0.07] bg-[#1f222c] text-slate-200 hover:border-white/20 hover:bg-[#262a36]'
                        }`}
                      >
                        {justAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Ditambah</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>+ Keranjang</span>
                            {inCartQty > 0 && (
                              <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-[#a855f7]/25 border border-[#a855f7]/50 text-[10px] font-bold text-[#e9d5ff] leading-none tabular-nums">
                                {inCartQty}
                              </span>
                            )}
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* Kalkulator Estimasi Harga (Real-Time) */}
        <PriceCalculator />

        <div className="section-divider" aria-hidden="true" />

        {/* Hasil Karya & Portofolio (Interaktif) */}
        <PortfolioSection onSelectService={setSelectedService} />

        <div className="section-divider" aria-hidden="true" />

        {/* Keunggulan & Cara Order (subtle tonal background shift) */}
        <section id="keunggulan" className="section section-alt">
          <div className="wrap" data-reveal>
            <div className="sec-head">
              <span className="eyebrow">Keunggulan &amp; Alur</span>
              <h2>Murah, tapi tetap dikerjakan serius.</h2>
              <p>Proses jelas dari awal pemesanan sampai file, link, atau laporan diterima.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {BENEFITS.map((benefit, idx) => {
                const tones = ['violet', 'cyan', 'emerald', 'violet'] as const;
                return (
                  <div
                    key={benefit.id}
                    data-tone={tones[idx]}
                    className="card p-5 gap-2 min-w-0"
                  >
                    <h3 className="text-[17px] card-wrap-safe">{benefit.title}</h3>
                    <p className="sub tabular-nums card-wrap-safe">{benefit.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ORDER_STEPS.map((step, idx) => {
                const tones = ['violet', 'cyan', 'emerald'] as const;
                return (
                  <div
                    key={step.number}
                    data-tone={tones[idx]}
                    className="card p-5 gap-2 min-w-0"
                  >
                    <span className="text-xs font-display font-bold text-[#a855f7] tracking-[0.14em] uppercase">
                      Langkah {step.number}
                    </span>
                    <h3 className="text-[18px] card-wrap-safe">{step.title}</h3>
                    <p className="sub card-wrap-safe">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* Testimoni */}
        <section id="testimoni" className="section">
          <div className="wrap" data-reveal>
            <div className="sec-head">
              <span className="eyebrow">Testimoni</span>
              <h2>Kata mereka yang sudah order</h2>
              <p>Ulasan pelanggan layanan web, desain, tugas IT, animasi, dan joki AFK Roblox.</p>
            </div>

            <div className="grid-3">
              {TESTIMONIALS.map((item, idx) => {
                const tones = ['cyan', 'violet', 'emerald'] as const;
                const initials = item.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <article key={item.id} data-tone={tones[idx]} className="card min-w-0">
                    <div className="stars" aria-label={`Rating ${item.rating} dari 5`}>
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-[#facc15] text-[#facc15]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="quote card-wrap-safe">&ldquo;{item.comment}&rdquo;</p>

                    <div className="who">
                      <span className="avatar" aria-hidden="true">{initials}</span>
                      <div className="min-w-0">
                        <b className="card-wrap-safe">{item.name}</b>
                        <span className="card-wrap-safe block">{item.servicePurchased}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <div className="section-divider" aria-hidden="true" />

        {/* FAQ (subtle tonal background shift) */}
        <section id="faq" className="section section-alt">
          <div className="wrap" data-reveal>
            <div className="sec-head">
              <span className="eyebrow">FAQ</span>
              <h2>Yang sering ditanyakan</h2>
              <p>Informasi estimasi pengerjaan, keamanan AFK Roblox, pembayaran, dan harga.</p>
            </div>

            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="wrap">
          <div className="foot">
            <div>
              <a href="#top" className="logo" aria-label="VOUMZ DIGITAL STORE — Beranda">
                <VoumzLogo size="footer" />
              </a>
              <p className="mt-3">
                Masih bingung pilih yang mana? Tanya aja dulu lewat WhatsApp{' '}
                <span className="price-tabular text-[#ececf4] font-medium">{STORE_CONTACT.whatsappDisplay}</span>.
              </p>

              <div className="flex items-center gap-2.5 mt-4">
                <a
                  href={STORE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram VOUMZ Digital Store"
                  className="w-9 h-9 rounded-lg border border-white/[0.07] bg-[#181a22] text-[#a1a6b5] hover:text-[#f2f3f7] hover:border-white/20 flex items-center justify-center transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={STORE_CONTACT.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok VOUMZ Digital Store"
                  className="w-9 h-9 rounded-lg border border-white/[0.07] bg-[#181a22] text-[#a1a6b5] hover:text-[#f2f3f7] hover:border-white/20 flex items-center justify-center transition-colors"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Admin VOUMZ Digital Store"
                  className="w-9 h-9 rounded-lg border border-white/[0.07] bg-[#181a22] text-[#a1a6b5] hover:text-[#22c55e] hover:border-[#22c55e]/50 flex items-center justify-center transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4>Metode Pembayaran</h4>
              <ul className="pay">
                {PAYMENT_METHODS.map((method) => (
                  <li key={method.id}>{method.name}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Informasi</h4>
              <ul className="foot-links">
                <li><a href="#katalog">Katalog Layanan</a></li>
                <li><a href="#kalkulator">Kalkulator Harga</a></li>
                <li><a href="#portofolio">Portofolio</a></li>
                <li><a href="#keunggulan">Keunggulan</a></li>
                <li><a href="#testimoni">Testimoni</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li>
                  <button type="button" onClick={() => setActiveLegalDoc('terms')}>
                    Syarat &amp; Ketentuan
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveLegalDoc('warranty')}>
                    Kebijakan Garansi &amp; Refund
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="copy">
            <span>&copy; {new Date().getFullYear()} {STORE_CONTACT.brandName}</span>
            <span>WA Admin: <strong className="text-[#ececf4] price-tabular">{STORE_CONTACT.whatsappDisplay}</strong></span>
          </div>
        </div>
      </footer>

      {/* Clean Floating WhatsApp Button */}
      <a
        href={directWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Admin via WhatsApp"
        className="fab"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>

      {/* WhatsApp Auto-Order Modal */}
      <OrderModal service={selectedService} onClose={() => setSelectedService(null)} />

      {/* Legal Information Modal */}
      <LegalModal docKey={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />

      {/* Multi-Order Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onBrowseServices={handleQuickOrder}
      />

      {/* Added-to-Cart Toast Feedback */}
      {cartToast && (
        <div role="status" aria-live="polite" className="cart-toast">
          <span className="w-5 h-5 rounded-full bg-[#10b981]/20 border border-[#34d399]/50 text-[#4ade80] flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
          </span>
          <span className="truncate max-w-[200px] sm:max-w-[260px]">
            <strong className="font-semibold">{cartToast}</strong> masuk keranjang
          </span>
          <button
            type="button"
            onClick={() => {
              setCartToast(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-bold text-[#c084fc] hover:text-[#e9d5ff] whitespace-nowrap cursor-pointer ml-1"
          >
            Lihat ({cartCount})
          </button>
        </div>
      )}
    </div>
  );
}
