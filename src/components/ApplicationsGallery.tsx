import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

interface ApplicationItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  src: string;
  span: string;
  aspect: string;
}

const ITEMS: ApplicationItem[] = [
  {
    id: 'coats',
    index: '01',
    title: 'Clinical Apparel',
    subtitle: 'Embroidered lab coats & staff lanyards',
    src: '/assets/mockup-coats.jpg',
    span: 'md:col-span-7',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'stationery',
    index: '02',
    title: 'Stationery & Rx',
    subtitle: 'Assessment forms, prescription pads & cards',
    src: '/assets/mockup-stationery.jpg',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'badge',
    index: '03',
    title: 'Identity Badges',
    subtitle: 'Reels & ID cards',
    src: '/assets/mockup-badge.jpg',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'clipboards',
    index: '04',
    title: 'Intake Systems',
    subtitle: 'Clipboards & pens',
    src: '/assets/mockup-clipboards.jpg',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'scale',
    index: '05',
    title: 'Diagnostics',
    subtitle: 'Branded instruments',
    src: '/assets/mockup-scale.jpg',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
];

export const ApplicationsGallery: React.FC = () => {
  const [active, setActive] = useState<ApplicationItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10">
        {ITEMS.map((item) => (
          <figure key={item.id} className={`${item.span} group`}>
            <button
              type="button"
              onClick={() => setActive(item)}
              className="block w-full text-left focus:outline-none"
            >
              <div
                className={`relative w-full ${item.aspect} overflow-hidden rounded-2xl bg-[#F8F9FA] border border-[#EAECEF] transition-all duration-500 group-hover:border-[#CBD5E1]`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-[#EAECEF] flex items-center justify-center opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#111315]" />
                </div>
              </div>
              <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 px-0.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] text-[#9CA3AF] tabular">{item.index}</span>
                  <span className="text-sm font-medium text-[#111315] tracking-tight">
                    {item.title}
                  </span>
                </div>
                <span className="text-xs text-[#6B7280] hidden sm:inline truncate">
                  {item.subtitle}
                </span>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {/* Minimal White Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md flex items-center justify-center p-6 md:p-12"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            className="fixed top-6 right-6 w-10 h-10 rounded-full border border-[#E5E7EB] bg-white flex items-center justify-center text-[#111315] hover:border-[#111315] transition-colors"
            aria-label="Close preview"
          >
            <X className="w-4 h-4" />
          </button>

          <div
            className="max-w-5xl w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-2xl overflow-hidden border border-[#EAECEF] bg-[#F8F9FA] shadow-sm">
              <img
                src={active.src}
                alt={active.title}
                className="w-full max-h-[76vh] object-contain bg-[#F8F9FA]"
              />
            </div>
            <div className="flex items-baseline justify-between px-1">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#9CA3AF]">{active.index}</span>
                <span className="text-sm font-medium text-[#111315]">{active.title}</span>
              </div>
              <span className="text-xs text-[#6B7280]">{active.subtitle}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
