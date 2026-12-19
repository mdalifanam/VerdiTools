import {useId, useState} from 'react';
import {ChevronDown} from 'lucide-react';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
  defaultOpenIndex?: number | null;
}

export function FAQ({items, defaultOpenIndex = 0}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();

  return (
    <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="vt-transition flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-medium text-[#1F2937] hover:text-[#14532D]"
              >
                <span className="leading-snug">{item.question}</span>
                <ChevronDown
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`vt-transition shrink-0 text-[#6B7280] ${
                    isOpen ? 'rotate-180 text-[#14532D]' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen}
              className="vt-accordion-content"
            >
              <div className="vt-accordion-inner">
                <p className="max-w-3xl pb-5 pr-8 text-[15px] leading-relaxed text-[#6B7280]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
