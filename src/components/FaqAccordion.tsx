import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FaqItem } from '../data/catalog';

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="faq-list">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="faq-item" data-open={isOpen ? 'true' : 'false'}>
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="faq-trigger"
            >
              <span>{item.question}</span>
              <span className="faq-plus" aria-hidden="true">
                <Plus className="w-4 h-4" />
              </span>
            </button>

            <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
              <div className="accordion-inner">
                <p className="faq-answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
