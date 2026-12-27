import React, { useState, useEffect, useMemo, useRef } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, AlertCircle } from 'lucide-react';
import {
  SERVICES,
  PAYMENT_METHODS,
  STORE_CONTACT,
  formatRupiah,
  buildWhatsAppUrl,
} from '../data/catalog';
import { ServiceIcon, WhatsAppIcon } from './BrandIcons';

export interface CartEntry {
  serviceId: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (serviceId: string, delta: number) => void;
  onRemoveItem: (serviceId: string) => void;
  onClearCart: () => void;
  onBrowseServices: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseServices,
}) => {
  const [buyerName, setBuyerName] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const paymentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const enrichedItems = useMemo(
    () =>
      items
        .map((entry) => {
          const service = SERVICES.find((s) => s.id === entry.serviceId);
          if (!service) return null;
          return {
            ...entry,
            service,
            subtotal: service.priceFrom * entry.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
    [items]
  );

  const totalQty = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.quantity, 0),
    [enrichedItems]
  );

  const totalAmount = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.subtotal, 0),
    [enrichedItems]
  );

  const selectedPayment = useMemo(
    () => PAYMENT_METHODS.find((m) => m.id === paymentId) ?? null,
    [paymentId]
  );

  const waMessage = useMemo(() => {
    if (enrichedItems.length === 0) return '';
    const itemLines = enrichedItems.map((item, idx) => {
      const qtyLabel = item.service.unitLabel
        ? `${item.quantity} ${item.service.unitLabel}`
        : `${item.quantity}x`;
      return `${idx + 1}. ${item.service.name} (${qtyLabel}) — ${formatRupiah(item.subtotal)}`;
    });

    const lines = [
      `Halo Admin ${STORE_CONTACT.brandName}, saya mau checkout gabungan:`,
      '',
      ...itemLines,
      '',
      `Total Item: ${totalQty} item`,
      `Total Estimasi Mulai: ${formatRupiah(totalAmount)}`,
      `Nama: ${buyerName.trim() || '-'}`,
      `Metode Pembayaran: ${selectedPayment ? selectedPayment.name : '-'}`,
    ];

    if (notes.trim()) {
      lines.push(`Catatan / Detail: ${notes.trim()}`);
    }

    lines.push('', 'Mohon konfirmasi total harga akhir dan instruksi pembayarannya. Terima kasih!');
    return lines.join('\n');
  }, [enrichedItems, totalQty, totalAmount, buyerName, selectedPayment, notes]);

  const waUrl = useMemo(() => buildWhatsAppUrl(waMessage), [waMessage]);

  const handleCheckoutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (enrichedItems.length === 0) {
      e.preventDefault();
      return;
    }
    if (!buyerName.trim() || buyerName.trim().length < 2) {
      e.preventDefault();
      setErrorMsg('Mohon isi nama pemesan minimal 2 karakter terlebih dahulu.');
      nameRef.current?.focus();
      return;
    }
    if (!paymentId) {
      e.preventDefault();
      setErrorMsg('Mohon pilih metode pembayaran sebelum checkout ke WhatsApp.');
      paymentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setErrorMsg('');
  };

  return (
    <div
      className={`cart-overlay ${isOpen ? 'is-open' : ''}`}
      aria-hidden={!isOpen}
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className={`cart-drawer ${isOpen ? 'is-open' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-dashed border-white/[0.07] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-lg border border-white/[0.07] bg-[#181a22] text-[#a5b4fc] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 id="cart-drawer-title" className="font-display text-lg font-bold text-[#f3f4f6] leading-tight">
                Keranjang Belanja
              </h2>
              <p className="text-xs text-[#9ca3af] tabular-nums">
                {totalQty > 0 ? `${totalQty} item siap checkout` : 'Multi-order dalam satu nota'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {enrichedItems.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-medium text-[#9ca3af] hover:text-[#f472b6] px-2 py-1 rounded-md transition-colors cursor-pointer"
              >
                Kosongkan
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup keranjang belanja"
              className="w-9 h-9 rounded-lg border border-white/[0.07] bg-white/[0.02] text-[#a1a6b5] hover:text-[#f2f3f7] hover:border-white/20 inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {enrichedItems.length === 0 ? (
            <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center gap-3 px-4">
              <span className="w-14 h-14 rounded-xl border border-white/[0.07] bg-[#181a22] text-[#a1a6b5] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#f3f4f6]">
                  Keranjang masih kosong
                </p>
                <p className="text-xs text-[#9a9ab3] mt-1 max-w-[240px]">
                  Pilih layanan dari katalog lalu tekan tombol “+ Keranjang” untuk menggabungkan pesanan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseServices();
                }}
                className="btn btn-primary mt-2 text-[13px]"
              >
                Lihat Layanan
              </button>
            </div>
          ) : (
            <>
              {/* Selected Items List */}
              <div className="space-y-3">
                {enrichedItems.map(({ service, quantity, subtotal }) => (
                  <div
                    key={service.id}
                    className="rounded-lg border border-white/[0.07] bg-[#181a22] p-3.5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: service.accentBg,
                            borderColor: `${service.accentColor}40`,
                          }}
                        >
                          <ServiceIcon serviceId={service.id} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[13.5px] font-semibold text-[#f3f4f6] leading-snug card-wrap-safe">
                            {service.name}
                          </h3>
                          <p className="text-[11px] text-[#9ca3af] price-tabular mt-0.5">
                            {formatRupiah(service.priceFrom)}
                            {service.unitLabel ? ` / ${service.unitLabel}` : ' / item'}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(service.id)}
                        aria-label={`Hapus ${service.name}`}
                        className="w-7 h-7 rounded-lg text-[#9ca3af] hover:text-[#f472b6] hover:bg-[#f472b6]/10 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-dashed border-white/[0.07]">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(service.id, -1)}
                          aria-label={`Kurangi jumlah ${service.name}`}
                          className="w-7 h-7 rounded-md border border-white/[0.07] bg-[#1f222c] hover:border-white/20 text-[#f2f3f7] inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="min-w-[44px] text-center text-xs font-bold text-[#f3f4f6] price-tabular">
                          {quantity} {service.unitLabel ? service.unitLabel : 'x'}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(service.id, 1)}
                          aria-label={`Tambah jumlah ${service.name}`}
                          className="w-7 h-7 rounded-md border border-white/[0.07] bg-[#1f222c] hover:border-white/20 text-[#f2f3f7] inline-flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#f3f4f6] price-tabular">
                        {formatRupiah(subtotal)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Buyer Info Form */}
              <div className="space-y-3 pt-4 border-t border-dashed border-white/[0.07]">
                <div>
                  <label htmlFor="cart-buyer-name" className="block text-[12.5px] font-semibold text-[#ececf4] mb-1.5">
                    Nama Pemesan <span className="text-[#f472b6]">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="cart-buyer-name"
                    type="text"
                    maxLength={60}
                    value={buyerName}
                    onChange={(e) => {
                      setBuyerName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Nama panggilan Anda"
                    className="order-input"
                  />
                </div>

                <div>
                  <label htmlFor="cart-notes" className="block text-[12.5px] font-semibold text-[#ececf4] mb-1.5">
                    Catatan / Detail Pesanan <span className="font-normal text-[#9a9ab3]">(opsional)</span>
                  </label>
                  <textarea
                    id="cart-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Konsep warna gelap, username Roblox, atau target deadline"
                    className="order-input resize-none"
                  />
                </div>

                {/* Payment Method */}
                <div ref={paymentRef}>
                  <span className="block text-[12.5px] font-semibold text-[#ececf4] mb-2">
                    Metode Pembayaran <span className="text-[#f472b6]">*</span>
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PAYMENT_METHODS.map((method) => {
                      const active = method.id === paymentId;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setPaymentId(method.id);
                            if (errorMsg) setErrorMsg('');
                          }}
                          className={`px-2.5 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? 'border-[#5e6ad2] bg-[#5e6ad2]/15 text-[#f3f4f6]'
                              : 'border-white/[0.07] bg-[#181a22] text-[#a1a6b5] hover:text-[#f2f3f7] hover:border-white/20'
                          }`}
                        >
                          {method.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2 px-3 py-2.5 rounded-lg border border-[#f472b6]/40 bg-[#f472b6]/10 text-xs text-[#fbcfe8]"
                >
                  <AlertCircle className="w-4 h-4 text-[#f472b6] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sticky Checkout Footer */}
        {enrichedItems.length > 0 && (
          <div className="px-5 py-4 border-t border-white/[0.07] bg-[#15171d] space-y-3 shrink-0">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between gap-3 text-xs text-[#a1a6b5]">
                <span>Subtotal ({totalQty} item)</span>
                <span className="font-semibold text-[#f2f3f7] price-tabular">
                  {formatRupiah(totalAmount)}
                </span>
              </div>
              <div className="flex justify-between items-baseline gap-3 pt-1.5 border-t border-dashed border-white/[0.07]">
                <span className="font-semibold text-[#f2f3f7]">Total Estimasi</span>
                <span className="font-display text-2xl font-bold text-[#f2f3f7] price-tabular">
                  {formatRupiah(totalAmount)}
                </span>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCheckoutClick}
              className="btn btn-primary btn-block"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Checkout Semua via WhatsApp</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
};
