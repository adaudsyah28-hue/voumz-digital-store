import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCS } from '../data/catalog';

export type LegalDocKey = 'terms' | 'warranty';

interface LegalModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docKey, onClose }) => {
  useEffect(() => {
    if (!docKey) return;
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
  }, [docKey, onClose]);

  if (!docKey) return null;

  const doc = LEGAL_DOCS[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#07080b]/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="order-dialog-panel w-full sm:max-w-xl max-h-[88vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-dashed border-white/[0.07] shrink-0">
          <div>
            <h2 id="legal-modal-title" className="font-display text-lg sm:text-xl font-bold text-[#f3f4f6]">
              {doc.title}
            </h2>
            <p className="text-xs text-[#9ca3af] mt-0.5">{doc.updatedAt}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dokumen"
            className="w-9 h-9 rounded-lg border border-white/[0.07] bg-white/[0.02] text-[#a1a6b5] hover:text-[#f2f3f7] hover:border-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {doc.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="text-sm font-semibold text-[#f3f4f6]">{section.heading}</h3>
              <p className="text-sm text-[#9ca3af] leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-white/[0.07] flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-primary py-2.5 px-5"
          >
            Saya Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};
