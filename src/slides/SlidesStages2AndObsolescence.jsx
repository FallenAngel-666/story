import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Sparkles, BatteryWarning, Smartphone, RefreshCw, Trash2, Flame, Recycle } from 'lucide-react';
import { FloatingParticles } from '../components/Atmosphere';

/* ============================================================================
   SLIDE 9 — CONSUMPTION (Animated Shopping Experience)
   ============================================================================ */
const SHOPPING_SCENES = [
  {
    tag: 'SCENE A • HYPER-ADVERTISING',
    headline: '3,000+ Ads Every Single Day',
    copy: 'Billboards, feeds, and flash sales manufacture urgency—telling us our identity depends on the newest purchase.',
    badge: 'BUY NOW • 50% OFF',
  },
  {
    tag: 'SCENE B • THE SHOPPING TREADMILL',
    headline: 'Work → Watch → Spend → Repeat',
    copy: 'Leisure time shifts toward shopping malls and online carts, accelerating material throughput.',
    badge: 'LIMITED DROP • TODAY',
  },
  {
    tag: 'SCENE C • THE GOLDEN ARROW',
    headline: 'The Heart of the Materials Economy',
    copy: 'When consumption slows, the linear system panics—driving constant pressure to buy more stuff.',
    badge: 'UPGRADE REQUIRED',
  },
];

export function Slide9Consumption() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const scene = SHOPPING_SCENES[sceneIdx];

  return (
    <div className="relative flex h-full w-full items-center px-16 py-12">
      <FloatingParticles count={22} color="#EAB308" />

      <div className="relative z-10 grid w-full grid-cols-12 items-center gap-10">
        {/* Left: Narrative & interactive scene switcher */}
        <div className="col-span-5">
          <span className="inline-block rounded-full border border-[#EAB308]/40 bg-[#EAB308]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.24em] text-[#EAB308]">
            Stage 04 • Consumer Culture
          </span>
          <h2 className="mt-3 font-display text-[66px] leading-none tracking-wide text-[#FAF7F0]">
            CONSUMPTION
          </h2>
          <p className="mt-2 font-editorial text-xl italic text-[#F5F1E6]/85">
            “Buying things we don’t need to keep the conveyor belt moving.”
          </p>

          {/* Animated scene transition card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.tag}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="mt-6 rounded-2xl border border-[#EAB308]/35 bg-[#071A26]/85 p-6 backdrop-blur-md"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#EAB308]">
                {scene.tag}
              </span>
              <h3 className="mt-1 font-heading text-2xl font-bold text-[#FAF7F0]">{scene.headline}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F1E6]/80">{scene.copy}</p>
            </motion.div>
          </AnimatePresence>

          {/* Scene Selector Buttons */}
          <div className="mt-5 flex gap-3">
            {SHOPPING_SCENES.map((s, idx) => (
              <button
                key={s.tag}
                onClick={() => setSceneIdx(idx)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  idx === sceneIdx
                    ? 'bg-[#EAB308] text-[#041018]'
                    : 'border border-white/15 bg-white/5 text-[#FAF7F0] hover:border-[#EAB308]/60'
                }`}
              >
                Scene {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Person surrounded by products, ads & gadgets */}
        <div className="col-span-7">
          <div className="relative h-[475px] overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0A2533] via-[#113344] to-[#081A24] shadow-2xl">
            <svg viewBox="0 0 660 475" className="h-full w-full">
              {/* Pulsing advertisement rings */}
              <motion.circle
                cx="330"
                cy="255"
                r="140"
                fill="none"
                stroke="#EAB308"
                strokeOpacity="0.22"
                strokeWidth="2"
                strokeDasharray="8 8"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '330px', originY: '255px' }}
              />
              <motion.circle
                cx="330"
                cy="255"
                r="195"
                fill="none"
                stroke="#2DD4BF"
                strokeOpacity="0.18"
                strokeWidth="1.5"
                strokeDasharray="5 10"
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '330px', originY: '255px' }}
              />

              {/* Central Person Silhouette holding bags */}
              <g transform="translate(295, 165)">
                <circle cx="35" cy="24" r="20" fill="#FAF7F0" />
                <path d="M10,54 Q35,44 60,54 L66,138 L4,138 Z" fill="#2DD4BF" />
                <rect x="14" y="138" width="16" height="58" rx="6" fill="#0F3C4E" />
                <rect x="40" y="138" width="16" height="58" rx="6" fill="#0F3C4E" />
                {/* Shopping bags in hands */}
                <rect x="-24" y="94" width="30" height="36" rx="4" fill="#EAB308" />
                <rect x="64" y="94" width="30" height="36" rx="4" fill="#D97742" />
              </g>
            </svg>

            {/* Floating Ads & Gadgets around the person */}
            {[
              { label: scene.badge, sub: 'Flash Promotion', x: '7%', y: '10%', color: '#EAB308', delay: 0 },
              { label: 'NEW GADGET X', sub: 'Must-Have Tech', x: '66%', y: '12%', color: '#2DD4BF', delay: 0.4 },
              { label: 'FAST FASHION', sub: '52 Micro-Seasons', x: '8%', y: '68%', color: '#D97742', delay: 0.8 },
              { label: '1-CLICK BUY', sub: 'Next-Day Delivery', x: '67%', y: '68%', color: '#5BB98C', delay: 1.2 },
            ].map((ad) => (
              <motion.div
                key={ad.label}
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 3.4, delay: ad.delay, repeat: Infinity, ease: 'easeInOut' }}
                style={{ left: ad.x, top: ad.y, borderColor: `${ad.color}66` }}
                className="absolute rounded-2xl border bg-[#061822]/90 px-4 py-3 backdrop-blur-md shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" style={{ color: ad.color }} />
                  <span className="font-heading text-sm font-bold tracking-wider text-[#FAF7F0]">{ad.label}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-white/65">{ad.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 10 — PLANNED OBSOLESCENCE (Before & After Visual Transformation)
   ============================================================================ */
export function Slide10PlannedObsolescence() {
  const [phase, setPhase] = useState('after'); // 'before' | 'after'

  return (
    <div className="relative flex h-full w-full flex-col justify-between px-16 py-12">
      <FloatingParticles count={18} color="#E05A47" />

      {/* Header */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#E05A47]">
            Engineered Short Lifespan
          </span>
          <h2 className="mt-1 font-display text-[60px] leading-none tracking-wide text-[#FAF7F0]">
            PLANNED <span className="text-[#E05A47]">OBSOLESCENCE</span>
          </h2>
        </div>

        {/* Toggle Before / After */}
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#071A26]/85 p-1.5">
          <button
            onClick={() => setPhase('before')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
              phase === 'before' ? 'bg-[#2DD4BF] text-[#041018]' : 'text-[#FAF7F0]/75'
            }`}
          >
            Before (Day 1)
          </button>
          <button
            onClick={() => setPhase('after')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
              phase === 'after' ? 'bg-[#E05A47] text-[#FAF7F0]' : 'text-[#FAF7F0]/75'
            }`}
          >
            After (24 Months)
          </button>
        </div>
      </div>

      {/* Before & After Comparison Stage */}
      <div className="relative z-10 my-auto grid grid-cols-12 items-center gap-8">
        {/* Left: Visual Transformation Device Card */}
        <div className="col-span-7 rounded-3xl border border-white/15 bg-[#0A141E]/85 p-7 backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-2 items-center gap-6">
            {/* BEFORE Device */}
            <motion.div
              animate={{ opacity: phase === 'before' ? 1 : 0.45, scale: phase === 'before' ? 1.03 : 0.96 }}
              onClick={() => setPhase('before')}
              className="cursor-pointer rounded-2xl border border-[#2DD4BF]/40 bg-[#071E2A] p-5 text-center"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2DD4BF]">
                YEAR 0 • UNBOXED
              </span>
              <svg viewBox="0 0 140 200" className="mx-auto my-4 h-44 w-32">
                <rect x="20" y="10" width="100" height="180" rx="16" fill="#0B2838" stroke="#2DD4BF" strokeWidth="3" />
                <rect x="30" y="26" width="80" height="140" rx="6" fill="#138A8A" fillOpacity="0.3" />
                <circle cx="70" cy="94" r="22" fill="#2DD4BF" fillOpacity="0.3" />
                <path d="M58,94 L67,103 L84,84" fill="none" stroke="#5BB98C" strokeWidth="4" strokeLinecap="round" />
                <rect x="52" y="174" width="36" height="4" rx="2" fill="#2DD4BF" />
              </svg>
              <p className="font-heading text-lg font-bold text-[#FAF7F0]">Peak Performance</p>
              <p className="text-xs text-[#F5F1E6]/70">Fast battery, crisp screen, full support</p>
            </motion.div>

            {/* AFTER Device */}
            <motion.div
              animate={{ opacity: phase === 'after' ? 1 : 0.45, scale: phase === 'after' ? 1.03 : 0.96 }}
              onClick={() => setPhase('after')}
              className="cursor-pointer rounded-2xl border border-[#E05A47]/50 bg-[#231418] p-5 text-center"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E05A47]">
                YEAR 2 • ENGINEERED FAILURE
              </span>
              <svg viewBox="0 0 140 200" className="mx-auto my-4 h-44 w-32">
                <rect x="20" y="10" width="100" height="180" rx="16" fill="#1E1418" stroke="#E05A47" strokeWidth="3" />
                <rect x="30" y="26" width="80" height="140" rx="6" fill="#3B1D22" />
                {/* Screen cracks */}
                <path d="M40,42 L74,88 L56,120 L92,152" fill="none" stroke="#FAF7F0" strokeOpacity="0.45" strokeWidth="2" />
                {/* Dead battery icon */}
                <rect x="52" y="76" width="32" height="18" rx="2" fill="none" stroke="#E05A47" strokeWidth="2.5" />
                <rect x="84" y="81" width="4" height="8" fill="#E05A47" />
                <rect x="56" y="80" width="6" height="10" fill="#E05A47" />
                <text x="70" y="118" textAnchor="middle" fill="#E05A47" fontSize="10" fontWeight="800">
                  UNREPAIRABLE
                </text>
              </svg>
              <p className="font-heading text-lg font-bold text-[#FAF7F0]">Designed for the Dump</p>
              <p className="text-xs text-[#F5F1E6]/70">Glued battery, fragile parts, halted updates</p>
            </motion.div>
          </div>
        </div>

        {/* Right: Explanation */}
        <div className="col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E05A47]/35 bg-[#071A26]/80 p-5 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <BatteryWarning className="h-6 w-6 text-[#E05A47]" />
              <h3 className="font-heading text-xl font-bold text-[#FAF7F0]">Built-In Lifespan Limits</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F1E6]/80">
              Products are intentionally engineered with non-replaceable batteries, proprietary screws, and fragile components so they break prematurely.
            </p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#071A26]/80 p-5 backdrop-blur-md">
            <h3 className="font-heading text-xl font-bold text-[#D97742]">Repair Costs More Than Replacement</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F1E6]/80">
              When fixing a device is made harder and costlier than buying a new one, consumers are pushed directly back to the checkout counter.
            </p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#071A26]/80 p-5 backdrop-blur-md">
            <p className="font-editorial text-lg italic text-[#2DD4BF]">
              “Planned obsolescence turns durable materials into short-lived waste—multiplying e-waste mountains worldwide.”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 11 — PERCEIVED OBSOLESCENCE (Working Classic vs Trendy New Model)
   ============================================================================ */
export function Slide11PerceivedObsolescence() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between px-16 py-12">
      <FloatingParticles count={18} color="#D97742" />

      {/* Header */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D97742]">
            Psychological Obsolescence
          </span>
          <h2 className="mt-1 font-display text-[60px] leading-none tracking-wide text-[#FAF7F0]">
            PERCEIVED <span className="text-[#D97742]">OBSOLESCENCE</span>
          </h2>
        </div>
        <p className="max-w-md text-right font-editorial text-lg italic text-[#F5F1E6]/85">
          “Convincing us to throw away things that are still 100% functional.”
        </p>
      </div>

      {/* Animated Side-by-Side Comparison */}
      <div className="relative z-10 my-auto grid grid-cols-11 items-center gap-6">
        {/* Perfectly Working Older Phone */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-5 rounded-3xl border border-[#5BB98C]/45 bg-[#072226]/85 p-6 text-center backdrop-blur-md"
        >
          <span className="inline-block rounded-full bg-[#5BB98C]/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#5BB98C]">
            Current Phone • Works Perfectly
          </span>

          <div className="my-5 flex justify-center">
            <div className="relative flex h-44 w-28 flex-col items-center justify-center rounded-3xl border-2 border-[#5BB98C] bg-[#0B2E34] p-3">
              <Smartphone className="h-10 w-10 text-[#5BB98C]" />
              <span className="mt-2 text-xs font-bold text-[#FAF7F0]">100% Healthy</span>
              <span className="text-[10px] text-[#5BB98C]">Calls • Apps • Camera OK</span>
            </div>
          </div>

          <p className="text-sm text-[#F5F1E6]/80">
            Zero hardware defects. Still meets every daily need—yet labeled “out of style” after a single season.
          </p>
        </motion.div>

        {/* Center Marketing Arrow */}
        <div className="col-span-1 flex flex-col items-center justify-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D97742]/20 text-[#D97742] ring-2 ring-[#D97742]/50"
          >
            <RefreshCw className="h-6 w-6" />
          </motion.div>
          <span className="text-center text-[10px] font-bold uppercase tracking-widest text-[#D97742]">
            Trend Hype
          </span>
        </div>

        {/* Fashionable New Model */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-5 relative overflow-hidden rounded-3xl border border-[#EAB308]/55 bg-gradient-to-br from-[#1C2A3A] to-[#2C2420] p-6 text-center shadow-2xl"
        >
          <motion.span
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EAB308]/25 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#EAB308]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            NEW SEASON EDITION
          </motion.span>

          <div className="my-5 flex justify-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex h-44 w-28 flex-col items-center justify-center rounded-3xl border-2 border-[#EAB308] bg-[#16202A] p-3 shadow-[0_0_30px_rgba(234,179,8,0.28)]"
            >
              <Smartphone className="h-10 w-10 text-[#EAB308]" />
              <span className="mt-2 text-xs font-bold text-[#FAF7F0]">New Color</span>
              <span className="text-[10px] text-[#EAB308]">Tiny Spec Bump</span>
            </motion.div>
          </div>

          <p className="text-sm text-[#F5F1E6]/85">
            Changed aesthetics, yearly launches, and social comparison create artificial dissatisfaction with what we already own.
          </p>
        </motion.div>
      </div>

      {/* Bottom Takeaway */}
      <div className="relative z-10 rounded-2xl border border-white/12 bg-[#071A26]/80 px-7 py-4 text-center backdrop-blur-md">
        <p className="text-sm text-[#F5F1E6]/90">
          <strong className="text-[#D97742]">Key Insight:</strong> Perceived obsolescence changes the{' '}
          <em>outside</em> of products so everyone can see how recently you bought them—turning contentment into waste.
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 12 — DISPOSAL (Household Dustbin -> Landfill / Incinerator / Recycling Limits)
   ============================================================================ */
export function Slide12Disposal() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between px-16 py-12">
      <FloatingParticles count={20} color="#C45335" mode="embers" />

      {/* Header */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#E05A47]">
            Stage 05 • End of the Linear Line
          </span>
          <h2 className="mt-1 font-display text-[62px] leading-none tracking-wide text-[#FAF7F0]">
            DISPOSAL
          </h2>
        </div>
        <p className="max-w-md text-right font-editorial text-lg italic text-[#F5F1E6]/85">
          “There is no such place as ‘away’. Everything thrown out remains on Earth.”
        </p>
      </div>

      {/* Animated Waste Transformation Scene */}
      <div className="relative z-10 my-auto overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#161B20] to-[#231B18] p-6 shadow-2xl">
        <svg viewBox="0 0 1120 265" className="w-full">
          {/* Household Dustbin on Left */}
          <g transform="translate(65, 115)">
            <rect x="0" y="25" width="76" height="92" rx="8" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
            <rect x="-6" y="14" width="88" height="14" rx="4" fill="#334155" />
            <line x1="22" y1="45" x2="22" y2="98" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <line x1="38" y1="45" x2="38" y2="98" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <line x1="54" y1="45" x2="54" y2="98" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <text x="38" y="138" textAnchor="middle" fill="#FAF7F0" fontSize="12" fontWeight="700">
              HOUSEHOLD BIN
            </text>
          </g>

          {/* Animated waste stream moving from dustbin to landfill */}
          <path d="M 155 170 L 420 170" stroke="#C45335" strokeWidth="3" strokeDasharray="8 8" />
          {[0, 1.1, 2.2].map((d) => (
            <motion.rect
              key={d}
              y="156"
              width="24"
              height="24"
              rx="4"
              fill="#D97742"
              animate={{ x: [155, 405], opacity: [0, 1, 1, 0], rotate: [0, 90] }}
              transition={{ duration: 3.3, delay: d, repeat: Infinity, ease: 'linear' }}
            />
          ))}

          {/* Landfill Mountain in Center */}
          <g transform="translate(425, 78)">
            <path d="M0,138 Q65,45 140,62 Q210,15 280,138 Z" fill="#4A352A" stroke="#C45335" strokeWidth="2.5" />
            <path d="M40,138 Q115,75 185,95 Q235,65 265,138 Z" fill="#36261E" />
            {/* Methane / leachate waves */}
            <motion.path
              d="M75,42 Q85,22 75,4 M145,28 Q155,10 145,-8 M205,48 Q215,30 205,12"
              fill="none"
              stroke="#EAB308"
              strokeOpacity="0.5"
              strokeWidth="2.5"
              animate={{ y: [0, -10, 0], opacity: [0.25, 0.75, 0.25] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <text x="140" y="162" textAnchor="middle" fill="#E05A47" fontSize="12" fontWeight="700">
              LANDFILL ACCUMULATION
            </text>
          </g>

          {/* Incinerator on Right */}
          <g transform="translate(770, 58)">
            <rect x="20" y="65" width="96" height="92" fill="#27272A" stroke="#E05A47" strokeWidth="2" rx="4" />
            <rect x="82" y="10" width="24" height="55" fill="#3F3F46" />
            <motion.circle
              cx="94"
              cy="6"
              r="14"
              fill="#E05A47"
              animate={{ y: [0, -34], opacity: [0.6, 0], scale: [0.8, 1.9] }}
              transition={{ duration: 2.6, repeat: Infinity }}
            />
            <polygon points="48,142 66,105 84,142" fill="#EAB308" opacity="0.85" />
            <text x="68" y="182" textAnchor="middle" fill="#D97742" fontSize="12" fontWeight="700">
              INCINERATION TOXINS
            </text>
          </g>

          {/* Small Recycling Loop (Showing Limitations) */}
          <g transform="translate(955, 88)">
            <circle cx="62" cy="62" r="46" fill="#0B2838" stroke="#5BB98C" strokeWidth="2.5" strokeDasharray="10 6" />
            <text x="62" y="58" textAnchor="middle" fill="#5BB98C" fontSize="11" fontWeight="800">
              RECYCLING
            </text>
            <text x="62" y="75" textAnchor="middle" fill="#FAF7F0" fontSize="10">
              Only a fraction
            </text>
            <text x="62" y="132" textAnchor="middle" fill="#5BB98C" fontSize="11" fontWeight="700">
              NOT ENOUGH ALONE
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom 4 Key Points */}
      <div className="relative z-10 grid grid-cols-4 gap-5">
        {[
          { icon: Trash2, title: 'Waste Accumulation', text: 'Massive volumes of packaging and short-lived goods pile up daily.', color: '#D97742' },
          { icon: Trash2, title: 'Landfill Pollution', text: 'Leachate contaminates groundwater while decaying organics emit methane.', color: '#E05A47' },
          { icon: Flame, title: 'Incineration Risks', text: 'Burning mixed plastics releases dioxins and toxic particulates into air.', color: '#EAB308' },
          { icon: Recycle, title: 'Recycling Limits', text: 'Recycling helps—but cannot keep pace with endless extraction and waste.', color: '#5BB98C' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border border-white/12 bg-[#071A26]/80 p-4 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4" style={{ color: item.color }} />
                <h3 className="font-heading text-lg font-bold text-[#FAF7F0]">{item.title}</h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F5F1E6]/78">{item.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
