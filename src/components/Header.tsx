import React, { useState } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { VoumzLogo, WhatsAppIcon } from './BrandIcons';

interface HeaderProps {
  onQuickOrder: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#katalog', label: 'Layanan' },
  { href: '#kalkulator', label: 'Kalkulator' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#faq', label: 'FAQ' },
];

export const Header: React.FC<HeaderProps> = ({ onQuickOrder, cartCount, onOpenCart }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap nav">
        {/* Zone 1: Stacked transparent VOUMZ brand wordmark */}
        <a href="#top" className="logo" aria-label="VOUMZ DIGITAL STORE — Beranda">
          <VoumzLogo size="nav" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="menu">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Zone 3: Cart icon + Primary action button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onQuickOrder}
            className="btn btn-primary hidden sm:inline-flex py-2 px-4 text-[13px]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Order via WA</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang belanja (${cartCount} item)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/[0.07] bg-[#181a22] text-[#f2f3f7] hover:border-white/20 hover:bg-[#1f222c] cursor-pointer transition-colors"
          >
            <ShoppingCart className="w-[18px] h-[18px]" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="cart-badge" aria-hidden="true">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/[0.07] text-[#f2f3f7] bg-transparent cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.07] bg-[#121318]">
          <nav aria-label="Navigasi mobile" className="wrap py-3 flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-[#a1a6b5] hover:text-[#f2f3f7] border-b border-white/[0.07] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onQuickOrder();
              }}
              className="btn btn-primary btn-block mt-3"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Order via WA</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
