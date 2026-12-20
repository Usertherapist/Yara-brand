import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface Swatch {
  name: string;
  role: string;
  hex: string;
  rgb: string;
  cmyk: string;
  ratio: string;
  ratioNum: number;
  darkText: boolean;
  bordered?: boolean;
}

const SWATCHES: Swatch[] = [
  {
    name: 'Background White',
    role: 'Clean, accessible canvas',
    hex: '#FFFFFF',
    rgb: '255 · 255 · 255',
    cmyk: '0 · 0 · 0 · 0',
    ratio: '60%',
    ratioNum: 60,
    darkText: true,
    bordered: true,
  },
  {
    name: 'Yara Blue',
    role: 'Primary · Calm & clinical care',
    hex: '#0192D3',
    rgb: '1 · 146 · 211',
    cmyk: '99 · 31 · 0 · 17',
    ratio: '28%',
    ratioNum: 28,
    darkText: false,
  },
  {
    name: 'Yara Red',
    role: 'Accent · Heart & empathy',
    hex: '#CC3E2F',
    rgb: '204 · 62 · 47',
    cmyk: '0 · 70 · 77 · 20',
    ratio: '12%',
    ratioNum: 12,
    darkText: false,
  },
];

export const ColorSystem: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div className="space-y-8">
      {/* Proportional usage bar */}
      <div className="w-full h-2 rounded-full overflow-hidden flex border border-[#EAECEF]">
        <div className="bg-white h-full" style={{ width: '60%' }} title="White 60%" />
        <div className="bg-[#0192D3] h-full" style={{ width: '28%' }} title="Yara Blue 28%" />
        <div className="bg-[#CC3E2F] h-full" style={{ width: '12%' }} title="Yara Red 12%" />
      </div>

      {/* Swatch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {SWATCHES.map((swatch, idx) => {
          const colSpan =
            idx === 0 ? 'md:col-span-5' : idx === 1 ? 'md:col-span-4' : 'md:col-span-3';
          const isCopied = copiedHex === swatch.hex;

          return (
            <button
              key={swatch.hex}
              type="button"
              onClick={() => handleCopy(swatch.hex)}
              className={`${colSpan} group relative text-left rounded-2xl p-6 md:p-7 min-h-[240px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 ${
                swatch.bordered
                  ? 'border border-[#E5E7EB] hover:border-[#CBD5E1]'
                  : 'border border-transparent'
              }`}
              style={{ backgroundColor: swatch.hex }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.14em] block mb-1.5 ${
                      swatch.darkText ? 'text-[#9CA3AF]' : 'text-white/70'
                    }`}
                  >
                    {swatch.ratio}
                  </span>
                  <h3
                    className={`text-lg font-medium tracking-tight ${
                      swatch.darkText ? 'text-[#111315]' : 'text-white'
                    }`}
                  >
                    {swatch.name}
                  </h3>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-full transition-colors ${
                    swatch.darkText
                      ? 'bg-[#F3F4F6] text-[#374151] group-hover:bg-[#E5E7EB]'
                      : 'bg-white/15 text-white group-hover:bg-white/25'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3 h-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 opacity-70" />
                      {swatch.hex}
                    </>
                  )}
                </span>
              </div>

              <div className="space-y-3 pt-10">
                <p
                  className={`text-xs leading-relaxed ${
                    swatch.darkText ? 'text-[#6B7280]' : 'text-white/80'
                  }`}
                >
                  {swatch.role}
                </p>

                <div
                  className={`pt-3 border-t flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] tabular ${
                    swatch.darkText
                      ? 'border-[#F1F3F5] text-[#6B7280]'
                      : 'border-white/15 text-white/75'
                  }`}
                >
                  <span>RGB {swatch.rgb}</span>
                  <span>CMYK {swatch.cmyk}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
