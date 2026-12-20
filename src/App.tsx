import React, { useState, useRef } from 'react';
import { Download, Pause, Play, ArrowUpRight } from 'lucide-react';
import { YaraMark, MarkMode } from './components/YaraMark';
import { ColorSystem } from './components/ColorSystem';
import { ApplicationsGallery } from './components/ApplicationsGallery';
import { TehranMap3D } from './components/TehranMap3D';

const NAV_ITEMS = [
  { id: 'overview', num: '01', label: 'Overview' },
  { id: 'mark', num: '02', label: 'Mark' },
  { id: 'color', num: '03', label: 'Color' },
  { id: 'applications', num: '04', label: 'Applications' },
  { id: 'location', num: '05', label: 'Location' },
];

const MARK_MODES: {
  id: MarkMode;
  label: string;
  tag: string;
  headline: string;
  caption: string;
}[] = [
  {
    id: 'full',
    label: 'Complete Mark',
    tag: 'Dual Human Forms',
    headline: 'Shoulder to shoulder.',
    caption:
      'Two stylized figures standing side by side — genuine companionship between caregiver and individual.',
  },
  {
    id: 'curve',
    label: 'The Curve',
    tag: 'Left · Blue Figure',
    headline: 'Difference without stigma.',
    caption:
      'A soft, continuous curve expresses unique physical condition with dignity and vitality — never brokenness.',
  },
  {
    id: 'heart',
    label: 'The Heart',
    tag: 'Right · Red Figure',
    headline: 'Care guided by warmth.',
    caption:
      'A balanced torso sculpted into a heart — uniting clinical expertise with love and emotional empathy.',
  },
  {
    id: 'grid',
    label: 'Geometry',
    tag: 'Proportion · 1.3 : 1',
    headline: 'Optical precision.',
    caption:
      'Twin circular heads, aligned central spine, and generous clearspace built to scale across print and space.',
  },
];

export default function App() {
  const [markMode, setMarkMode] = useState<MarkMode>('full');
  const [videoPlaying, setVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeMarkInfo = MARK_MODES.find((m) => m.id === markMode) || MARK_MODES[0];

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setVideoPlaying(true);
    } else {
      v.pause();
      setVideoPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111315]">
      {/* Minimal Fixed Hairline Header */}
      <header className="fixed top-0 inset-x-0 z-40 bg-white/85 backdrop-blur-md border-b border-[#F1F3F5]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#overview" className="flex items-center gap-3 group">
            <YaraMark className="w-7 h-auto" />
            <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#111315]">
              Yara Rehab
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Brand book sections">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-baseline gap-1.5 text-xs text-[#6B7280] hover:text-[#111315] transition-colors"
              >
                <span className="font-mono text-[10px] text-[#9CA3AF]">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <a
            href="/assets/yara-mark.svg"
            download="yara-rehab-mark.svg"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111315] border border-[#E5E7EB] hover:border-[#111315] rounded-full px-3.5 py-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>SVG</span>
          </a>
        </div>
      </header>

      <main className="pt-16">
        {/* 01 — OPENING & AMBIENT SPACE */}
        <section
          id="overview"
          className="relative max-w-6xl mx-auto px-6 min-h-[calc(100vh-4rem)] flex flex-col justify-between py-14 md:py-20"
        >
          {/* Top micro-metadata */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA3AF]">
            <span>Brand Identity Manual</span>
            <span>Tehran · IR</span>
          </div>

          {/* Centerpiece: Oversized Mark + Ultra-Minimal Statement */}
          <div className="my-auto py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-8">
              <div className="inline-block">
                <YaraMark className="w-32 sm:w-40 md:w-48 h-auto" interactiveSplit />
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-[-0.03em] leading-[1.06] text-[#111315]">
                  Empathy in motion.
                </h1>
                <p className="text-sm sm:text-base text-[#6B7280] max-w-md font-normal leading-relaxed">
                  South &amp; Central Tehran&apos;s comprehensive rehabilitation center — where
                  clinical care meets human companionship.
                </p>
              </div>
            </div>

            {/* Refined Small Ambient Video Frame (Section 5 Spec) */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-full max-w-[290px]">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#EAECEF] bg-[#F8F9FA] group">
                  <video
                    ref={videoRef}
                    src="/video/yara-ambient.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={toggleVideo}
                    aria-label={videoPlaying ? 'Pause ambient video' : 'Play ambient video'}
                    className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/85 backdrop-blur-sm border border-[#EAECEF] flex items-center justify-center text-[#111315] opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {videoPlaying ? (
                      <Pause className="w-3 h-3" />
                    ) : (
                      <Play className="w-3 h-3 ml-0.5" />
                    )}
                  </button>
                </div>
                <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF] px-0.5">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0192D3]" />
                    Inside the center
                  </span>
                  <span>Ambient</span>
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Bottom Strip */}
          <div className="pt-6 border-t border-[#F1F3F5] flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B7280]">
            <div className="flex items-center gap-6">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0192D3]" />
                Calm &amp; Care
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#CC3E2F]" />
                Warmth &amp; Heart
              </span>
            </div>
            <a
              href="#mark"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA3AF] hover:text-[#111315] transition-colors"
            >
              Scroll ↓
            </a>
          </div>
        </section>

        {/* 02 — INTERACTIVE MARK ANATOMY */}
        <section id="mark" className="border-t border-[#F1F3F5] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA3AF] block mb-2">
                  02 / The Mark
                </span>
                <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em]">
                  Anatomy of companionship
                </h2>
              </div>

              {/* Minimal Mode Switcher */}
              <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-full border border-[#EAECEF] bg-[#FAFBFD]">
                {MARK_MODES.map((m) => {
                  const isActive = markMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMarkMode(m.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs transition-all ${
                        isActive
                          ? 'bg-white text-[#111315] font-medium shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-[#EAECEF]'
                          : 'text-[#6B7280] hover:text-[#111315] border border-transparent'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Stage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 rounded-2xl border border-[#EAECEF] arch-grid bg-white p-10 sm:p-16 flex items-center justify-center min-h-[340px] sm:min-h-[420px]">
                <YaraMark mode={markMode} className="w-64 sm:w-80 h-auto" />
              </div>

              <div className="lg:col-span-5 lg:pl-6 space-y-6">
                <div className="space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0192D3]">
                    {activeMarkInfo.tag}
                  </span>
                  <h3 className="text-2xl font-light tracking-tight text-[#111315]">
                    {activeMarkInfo.headline}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {activeMarkInfo.caption}
                  </p>
                </div>

                {/* Compact Clearspace / Usage Pills */}
                <div className="pt-6 border-t border-[#F1F3F5] grid grid-cols-2 gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF] block">
                      Primary Canvas
                    </span>
                    <span className="text-xs font-medium text-[#111315] mt-1 block">
                      Pure White #FFFFFF
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CA3AF] block">
                      Min Digital Width
                    </span>
                    <span className="text-xs font-medium text-[#111315] mt-1 block tabular">
                      32 px · Vector SVG
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — COLOR SYSTEM */}
        <section id="color" className="border-t border-[#F1F3F5] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA3AF] block mb-2">
                  03 / Color System
                </span>
                <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em]">
                  Calm dominance, warm contrast
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#9CA3AF]">
                Click any swatch to copy HEX
              </span>
            </div>

            <ColorSystem />
          </div>
        </section>

        {/* 04 — PHYSICAL APPLICATIONS */}
        <section id="applications" className="border-t border-[#F1F3F5] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA3AF] block mb-2">
                  04 / Applications
                </span>
                <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em]">
                  Print, apparel &amp; space
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#9CA3AF]">
                05 Physical Touchpoints
              </span>
            </div>

            <ApplicationsGallery />
          </div>
        </section>

        {/* 05 — 3D TEHRAN LOCATION MAP */}
        <section id="location" className="border-t border-[#F1F3F5] py-24 md:py-32">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9CA3AF] block mb-2">
                  05 / Location
                </span>
                <h2 className="text-2xl sm:text-3xl font-light tracking-[-0.02em]">
                  Rooted in South Tehran
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#9CA3AF]">
                Interactive 3D Maquette
              </span>
            </div>

            <TehranMap3D />
          </div>
        </section>
      </main>

      {/* Minimal Architectural Footer */}
      <footer className="border-t border-[#F1F3F5] py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <YaraMark className="w-6 h-auto" />
            <span className="text-xs text-[#6B7280]">
              Yara Rehab — Brand Identity Guidelines
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#6B7280]">
            <a
              href="/assets/yara-mark.svg"
              download="yara-rehab-mark.svg"
              className="hover:text-[#111315] transition-colors"
            >
              Download SVG
            </a>
            <a
              href="https://yararehabclinic.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#111315] transition-colors"
            >
              yararehabclinic.com
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
