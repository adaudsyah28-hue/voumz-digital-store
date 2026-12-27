import React, { useState, useEffect, useMemo, useRef } from 'react';
import { X, Check, Copy, AlertCircle, Minus, Plus } from 'lucide-react';
import {
  ServiceItem,
  SERVICES,
  PAYMENT_METHODS,
  STORE_CONTACT,
  formatRupiah,
  buildWhatsAppUrl,
} from '../data/catalog';
import { ServiceIcon, WhatsAppIcon } from './BrandIcons';

interface OrderModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

interface FieldErrors {
  name?: string;
  account?: string;
  detail?: string;
  payment?: string;
}

export const OrderModal: React.FC<OrderModalProps> = ({ service, onClose }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [afkHours, setAfkHours] = useState<number>(1);
  const [buyerName, setBuyerName] = useState<string>('');
  const [accountInfo, setAccountInfo] = useState<string>('');
  const [detailText, setDetailText] = useState<string>('');
  const [deadline, setDeadline] = useState<string>('');
  const [paymentId, setPaymentId] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formBannerError, setFormBannerError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const accountInputRef = useRef<HTMLInputElement>(null);
  const detailInputRef = useRef<HTMLTextAreaElement>(null);
  const paymentSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (service) {
      setSelectedIds([service.id]);
      setAfkHours(1);
      setAccountInfo('');
      setDetailText('');
      setDeadline('');
      setPaymentId('');
      setFieldErrors({});
      setFormBannerError('');
      setCopied(false);
    }
  }, [service]);

  useEffect(() => {
    if (!service) return;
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
  }, [service, onClose]);

  const selectedServices = useMemo(
    () => SERVICES.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const hasAfkSelected = selectedIds.includes('afk');

  const estimatedTotal = useMemo(
    () =>
      selectedServices.reduce(
        (sum, item) => sum + (item.isHourly ? item.priceFrom * afkHours : item.priceFrom),
        0
      ),
    [selectedServices, afkHours]
  );

  const selectedPayment = useMemo(
    () => PAYMENT_METHODS.find((m) => m.id === paymentId) ?? null,
    [paymentId]
  );

  const orderSummaryText = useMemo(() => {
    if (selectedServices.length === 0) return '';
    const itemLines = selectedServices.map((item) => {
      if (item.isHourly) {
        return `- ${item.name} (${afkHours} jam) — Mulai ${formatRupiah(item.priceFrom * afkHours)}`;
      }
      return `- ${item.name} — Mulai ${formatRupiah(item.priceFrom)}`;
    });

    const lines = [
      `Halo Admin ${STORE_CONTACT.brandName}, saya mau pesan:`,
      '',
      ...itemLines,
      '',
      `Estimasi Total Mulai: ${formatRupiah(estimatedTotal)}`,
      `Nama: ${buyerName.trim()}`,
      `Metode Pembayaran: ${selectedPayment ? selectedPayment.name : '-'}`,
    ];

    if (hasAfkSelected && accountInfo.trim()) {
      lines.push(`Game / Username Roblox: ${accountInfo.trim()}`);
    }
    if (deadline.trim()) {
      lines.push(`Target Deadline: ${deadline.trim()}`);
    }
    if (detailText.trim()) {
      lines.push(`Detail Kebutuhan: ${detailText.trim()}`);
    }

    lines.push('', 'Mohon info total harga akhir dan detail pembayarannya. Terima kasih!');
    return lines.join('\n');
  }, [selectedServices, afkHours, estimatedTotal, selectedPayment, buyerName, hasAfkSelected, accountInfo, deadline, detailText]);

  const waUrl = useMemo(() => buildWhatsAppUrl(orderSummaryText), [orderSummaryText]);

  if (!service) return null;

  const clearFieldError = (field: keyof FieldErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formBannerError) setFormBannerError('');
  };

  const toggleService = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
    if (formBannerError) setFormBannerError('');
  };

  const validateForm = (): boolean => {
    const errors: FieldErrors = {};

    if (!buyerName.trim() || buyerName.trim().length < 2) {
      errors.name = 'Mohon isi nama panggilan Anda (minimal 2 karakter).';
    }
    if (hasAfkSelected && (!accountInfo.trim() || accountInfo.trim().length < 3)) {
      errors.account = 'Mohon cantumkan nama game & username Roblox Anda.';
    }
    if (!detailText.trim() || detailText.trim().length < 5) {
      errors.detail = 'Mohon jelaskan detail kebutuhan pesanan (minimal 5 karakter).';
    }
    if (!paymentId) {
      errors.payment = 'Mohon pilih salah satu metode pembayaran.';
    }

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setFormBannerError('Mohon lengkapi bagian yang ditandai sebelum melanjutkan ke WhatsApp.');
      if (errors.name) {
        nameInputRef.current?.focus();
      } else if (errors.account) {
        accountInputRef.current?.focus();
      } else if (errors.detail) {
        detailInputRef.current?.focus();
      } else if (errors.payment) {
        paymentSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return false;
    }

    setFormBannerError('');
    return true;
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateForm()) {
      e.preventDefault();
    }
  };

  const copyFallback = (text: string): boolean => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyOrder = async () => {
    if (!validateForm()) return;
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(orderSummaryText);
        success = true;
      } else {
        success = copyFallback(orderSummaryText);
      }
    } catch {
      success = copyFallback(orderSummaryText);
    }

    if (success) {
      setCopied(true);
      setFormBannerError('');
      setTimeout(() => setCopied(false), 2600);
    } else {
      setFormBannerError('Gagal menyalin otomatis. Silakan tekan tombol Kirim ke WhatsApp.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#07080b]/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      <div
        className="order-dialog-panel w-full sm:max-w-[540px] max-h-[92vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-dashed border-white/[0.07] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="app-icon">
              <ServiceIcon serviceId={service.id} className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 id="order-modal-title" className="font-display text-lg font-bold text-[#f3f4f6] truncate">
                {service.name}
              </h2>
              <p className="text-xs text-[#9ca3af]">
                {service.categoryLabel} · {service.duration}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form pemesanan"
            className="w-9 h-9 rounded-lg border border-white/[0.07] bg-white/[0.02] text-[#a1a6b5] hover:text-[#f2f3f7] hover:border-white/20 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-5 space-y-5">
          {/* 1. Multi-service nota checklist */}
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2.5">
              <span className="text-[13px] font-semibold text-[#ececf4]">
                Pilih Layanan (bisa digabung dalam satu nota)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {SERVICES.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleService(item.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left px-3.5 py-2.5 rounded-[10px] border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-[#5e6ad2] bg-[#5e6ad2]/12'
                        : 'border-white/[0.07] bg-[#121318] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-[#5e6ad2] border-[#5e6ad2] text-white'
                            : 'border-white/20 bg-transparent'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                      </span>
                      <span className={`text-[13.5px] font-medium truncate ${isSelected ? 'text-[#f3f4f6]' : 'text-[#cbd5e1]'}`}>
                        {item.name}
                      </span>
                    </div>
                    <span className={`text-xs font-semibold price-tabular shrink-0 ${isSelected ? 'text-[#a5b4fc]' : 'text-[#9ca3af]'}`}>
                      {formatRupiah(item.priceFrom)}
                      {item.unitLabel ? ` / ${item.unitLabel}` : ''}
                    </span>
                  </button>
                );
              })}
            </div>

            {hasAfkSelected && (
              <div className="mt-3 px-3.5 py-3 rounded-[10px] border border-white/[0.07] bg-[#121318] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[13px] font-semibold text-[#f3f4f6]">Durasi Joki AFK Roblox</p>
                  <p className="text-xs text-[#9ca3af] tabular-nums">
                    {formatRupiah(5000)} / jam · Subtotal {formatRupiah(5000 * afkHours)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Kurangi jam AFK"
                    onClick={() => setAfkHours((h) => Math.max(1, h - 1))}
                    className="w-8 h-8 rounded-lg border border-white/[0.07] bg-[#1f222c] hover:border-white/20 flex items-center justify-center text-[#f2f3f7] cursor-pointer transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-16 text-center text-sm font-semibold text-[#f3f4f6] price-tabular">
                    {afkHours} jam
                  </span>
                  <button
                    type="button"
                    aria-label="Tambah jam AFK"
                    onClick={() => setAfkHours((h) => Math.min(48, h + 1))}
                    className="w-8 h-8 rounded-lg border border-white/[0.07] bg-[#1f222c] hover:border-white/20 flex items-center justify-center text-[#f2f3f7] cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 2. Form Inputs with Inline Validation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="order-buyer-name" className="block text-[13px] font-semibold text-[#ececf4] mb-1.5">
                Nama <span className="text-[#f472b6]">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="order-buyer-name"
                type="text"
                maxLength={60}
                value={buyerName}
                onChange={(e) => {
                  setBuyerName(e.target.value);
                  clearFieldError('name');
                }}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'order-name-error' : undefined}
                placeholder="Nama panggilan Anda"
                className="order-input"
              />
              {fieldErrors.name && (
                <p id="order-name-error" className="text-xs text-[#f9a8d4] mt-1.5">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="order-deadline" className="block text-[13px] font-semibold text-[#ececf4] mb-1.5">
                Deadline <span className="font-normal text-[#9a9ab3]">(opsional)</span>
              </label>
              <input
                id="order-deadline"
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="Contoh: 2 hari lagi"
                className="order-input"
              />
            </div>
          </div>

          {hasAfkSelected && (
            <div>
              <label htmlFor="order-roblox-info" className="block text-[13px] font-semibold text-[#ececf4] mb-1.5">
                Game &amp; Username Roblox <span className="text-[#f472b6]">*</span>
              </label>
              <input
                ref={accountInputRef}
                id="order-roblox-info"
                type="text"
                value={accountInfo}
                onChange={(e) => {
                  setAccountInfo(e.target.value);
                  clearFieldError('account');
                }}
                aria-invalid={Boolean(fieldErrors.account)}
                aria-describedby={fieldErrors.account ? 'order-account-error' : undefined}
                placeholder="Contoh: Blox Fruits — @usernameRoblox"
                className="order-input"
              />
              {fieldErrors.account && (
                <p id="order-account-error" className="text-xs text-[#f9a8d4] mt-1.5">
                  {fieldErrors.account}
                </p>
              )}
            </div>
          )}

          <div>
            <label htmlFor="order-detail-text" className="block text-[13px] font-semibold text-[#ececf4] mb-1.5">
              {service.detailLabel} <span className="text-[#f472b6]">*</span>
            </label>
            <textarea
              ref={detailInputRef}
              id="order-detail-text"
              rows={3}
              value={detailText}
              onChange={(e) => {
                setDetailText(e.target.value);
                clearFieldError('detail');
              }}
              aria-invalid={Boolean(fieldErrors.detail)}
              aria-describedby={fieldErrors.detail ? 'order-detail-error' : undefined}
              placeholder={service.detailPlaceholder}
              className="order-input resize-none"
            />
            {fieldErrors.detail ? (
              <p id="order-detail-error" className="text-xs text-[#f9a8d4] mt-1.5">
                {fieldErrors.detail}
              </p>
            ) : (
              <p className="text-xs text-[#9a9ab3] mt-1.5">{service.helperTip}</p>
            )}
          </div>

          {/* 3. Payment Method */}
          <div ref={paymentSectionRef}>
            <span className="block text-[13px] font-semibold text-[#ececf4] mb-2">
              Metode Pembayaran <span className="text-[#f472b6]">*</span>
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PAYMENT_METHODS.map((method) => {
                const isSelected = method.id === paymentId;
                return (
                  <button
                    key={method.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setPaymentId(method.id);
                      clearFieldError('payment');
                    }}
                    className={`px-3 py-2.5 rounded-[10px] border text-left text-[13px] font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#5e6ad2] bg-[#5e6ad2]/15 text-[#f3f4f6]'
                        : fieldErrors.payment
                          ? 'border-[#f472b6]/50 bg-[#121318] text-[#a1a6b5] hover:text-[#f2f3f7]'
                          : 'border-white/[0.07] bg-[#121318] text-[#a1a6b5] hover:text-[#f2f3f7] hover:border-white/20'
                    }`}
                  >
                    {method.name}
                  </button>
                );
              })}
            </div>
            {fieldErrors.payment && (
              <p className="text-xs text-[#f9a8d4] mt-1.5">{fieldErrors.payment}</p>
            )}
          </div>

          {/* Summary Alert on blocked submit */}
          {formBannerError && (
            <div
              role="alert"
              className="flex items-start gap-2 px-3.5 py-2.5 rounded-[10px] border border-[#f472b6]/40 bg-[#f472b6]/10 text-xs text-[#fbcfe8]"
            >
              <AlertCircle className="w-4 h-4 text-[#f472b6] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{formBannerError}</span>
            </div>
          )}

          {/* Clean Summary */}
          <div className="rounded-lg border border-white/[0.07] bg-[#121318] p-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-[#9ca3af]">Jumlah layanan</span>
              <span className="font-semibold text-[#f3f4f6] price-tabular">{selectedServices.length} layanan</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#9ca3af]">Pembayaran</span>
              <span className={`font-semibold ${selectedPayment ? 'text-[#f3f4f6]' : 'text-[#9ca3af]'}`}>
                {selectedPayment ? selectedPayment.name : 'Belum dipilih'}
              </span>
            </div>
            <div className="flex justify-between items-baseline gap-3 pt-2.5 border-t border-dashed border-white/[0.07]">
              <span className="font-semibold text-[#f3f4f6]">Estimasi Mulai</span>
              <span className="font-display text-2xl font-bold text-[#f3f4f6] price-tabular">
                {formatRupiah(estimatedTotal)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-white/[0.07] bg-[#15171d] flex flex-col sm:flex-row gap-2.5 shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="btn btn-primary flex-1"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Kirim ke WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyOrder}
            className="btn btn-ghost"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#22c55e]" aria-hidden="true" />
                <span>Format Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Format Pesanan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
