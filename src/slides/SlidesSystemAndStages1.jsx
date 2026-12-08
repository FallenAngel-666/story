import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trees, Factory, Truck, ShoppingBag, Trash2, AlertTriangle, Droplets, Flame, ShieldAlert } from 'lucide-react';
import { FloatingParticles, PaperCutoutHills } from '../components/Atmosphere';

/* ============================================================================
   SLIDE 5 — THE LINEAR SYSTEM (Central Infographic)
   ============================================================================ */
const LINEAR_STAGES = [
  {
    id: 'extraction',
    step: '01',
    title: 'EXTRACTION',
    icon: Trees,
    color: '#5BB98C',
    summary: 'Harvesting timber, mining ores, pumping oil & drawing freshwater from ecosystems.',
  },
  {
    id: 'production',
    step: '02',
    title: 'PRODUCTION',
    icon: Factory,
    color: '#D97742',
    summary: 'Combining raw materials with energy and synthetic chemicals inside factories.',
  },
  {
    id: 'distribution',
    step: '03',
    title: 'DISTRIBUTION',
    icon: Truck,
    color: '#2DD4BF',
    summary: 'Shipping finished goods globally while keeping retail prices artificially low.',
  },
  {
    id: 'consumption',
    step: '04',
    title: 'CONSUMPTION',
    icon: ShoppingBag,
    color: '#EAB308',
    summary: 'Rapid purchasing driven by trends, marketing, and short product lifespans.',
  },
  {
    id: 'disposal',
    step: '05',
    title: 'DISPOSAL',
    icon: Trash2,
    color: '#E05A47',
    summary: 'Dumping and burning discarded items—releasing toxins and wasting materials.',
  },
];

export function Slide5LinearSystem() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = LINEAR_STAGES[activeIdx];

  return (
    <div className="relative flex h-full w-full flex-col justify-between px-14 py-12">
      <FloatingParticles count={20} color="#2DD4BF" />

      {/* Top Header */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#2DD4BF]">
            Central Documentary Infographic
          </span>
          <h2 className="mt-1 font-display text-[62px] leading-none tracking-wide text-[#FAF7F0]">
            THE <span className="text-[#2DD4BF]">LINEAR</span> SYSTEM
          </h2>
        </div>
        <div className="flex items-center gap-2.5 rounded-full border border-[#E05A47]/40 bg-[#E05A47]/15 px-4 py-2">
          <AlertTriangle className="h-4 w-4 text-[#E05A47]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F0]">
            A Linear System Cannot Run Indefinitely on a Finite Planet
          </span>
        </div>
      </div>

      {/* Sequential 5-stage animated horizontal diagram */}
      <div className="relative z-10 my-auto flex items-center justify-between gap-2">
        {LINEAR_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isSelected = idx === activeIdx;
          return (
            <React.Fragment key={stage.id}>
              <motion.button
                onClick={() => setActiveIdx(idx)}
                initial={{ opacity: 0, y: 36, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: isSelected ? 1.05 : 1 }}
                transition={{ delay: 0.2 + idx * 0.22, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex h-[245px] w-[205px] flex-col items-center justify-between rounded-2xl border p-5 text-center transition-all ${
                  isSelected
                    ? 'bg-[#071A26]/95 shadow-[0_18px_45px_rgba(0,0,0,0.65)]'
                    : 'border-white/12 bg-[#071A26]/70 hover:border-white/35'
                }`}
                style={{
                  borderColor: isSelected ? stage.color : undefined,
                  boxShadow: isSelected ? `0 0 30px ${stage.color}33` : undefined,
                }}
              >
                <span className="text-xs font-bold tracking-[0.24em] text-white/50">STAGE {stage.step}</span>

                <motion.div
                  animate={isSelected ? { scale: [1, 1.08, 1] } : {}}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="flex h-20 w-20 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: `${stage.color}20`,
                    border: `2px solid ${stage.color}88`,
                    color: stage.color,
                  }}
                >
                  <Icon className="h-9 w-9" />
                </motion.div>

                <div>
                  <h3 className="font-heading text-2xl font-bold tracking-wider text-[#FAF7F0]">
                    {stage.title}
                  </h3>
                  <div className="mx-auto mt-2 h-1 w-10 rounded-full" style={{ backgroundColor: stage.color }} />
                </div>
              </motion.button>

              {/* Connecting animated SVG arrow */}
              {idx < LINEAR_STAGES.length - 1 && (
                <motion.svg
                  viewBox="0 0 46 32"
                  className="h-8 w-10 shrink-0"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.35 + idx * 0.22, duration: 0.45 }}
                >
                  <motion.line
                    x1="2"
                    y1="16"
                    x2="34"
                    y2="16"
                    stroke="#2DD4BF"
                    strokeWidth="3"
                    strokeDasharray="6 5"
                    animate={{ strokeDashoffset: [22, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                  />
                  <polygon points="32,8 44,16 32,24" fill="#2DD4BF" />
                </motion.svg>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Bottom Interactive Stage Detail Strip */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex items-center justify-between rounded-2xl border border-white/15 bg-[#06151E]/85 px-7 py-5 backdrop-blur-md"
      >
        <div className="flex items-center gap-4">
          <span
            className="rounded-xl px-3.5 py-2 font-heading text-xl font-bold"
            style={{ backgroundColor: `${current.color}25`, color: current.color }}
          >
            {current.step} • {current.title}
          </span>
          <p className="text-base text-[#F5F1E6]/90">{current.summary}</p>
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2DD4BF]">
          Click any stage to inspect
        </span>
      </motion.div>
    </div>
  );
}

/* ============================================================================
   SLIDE 6 — EXTRACTION
   ============================================================================ */
export function Slide6Extraction() {
  const [depletionMode, setDepletionMode] = useState(false);

  return (
    <div className="relative flex h-full w-full items-center px-16 py-12">
      <PaperCutoutHills primary="#0F2D24" secondary="#153B30" accent="#1E4D3E" />
      <FloatingParticles count={18} color="#5BB98C" />

      <div className="relative z-10 grid w-full grid-cols-12 items-center gap-10">
        {/* Left: Animated Environmental Scene */}
        <div className="col-span-7">
          <div className="relative h-[475px] overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#0A2524] via-[#10342B] to-[#1A2A24] shadow-2xl">
            <svg viewBox="0 0 680 475" className="h-full w-full">
              {/* Sky & Sun */}
              <circle cx="570" cy="88" r="38" fill="#EAB308" opacity="0.22" />
              <circle cx="570" cy="88" r="24" fill="#F5F1E6" opacity="0.35" />

              {/* Mountain backdrop */}
              <polygon points="0,330 140,165 290,330" fill="#133D33" />
              <polygon points="180,330 355,135 530,330" fill="#194C3F" />
              {/* Open-pit mining terraced cut on right mountain */}
              <polygon points="410,330 535,190 680,260 680,330" fill="#4B3B2B" />
              <path d="M445,295 L595,295 M470,268 L625,268 M498,240 L645,240" stroke="#8C6D4F" strokeWidth="4" />

              {/* Ground */}
              <rect x="0" y="330" width="680" height="145" fill="#182D26" />

              {/* Animated Oil Derrick */}
              <g transform="translate(525, 232)">
                <polygon points="20,98 35,12 50,98" fill="none" stroke="#D97742" strokeWidth="3.5" />
                <line x1="25" y1="68" x2="45" y2="68" stroke="#D97742" strokeWidth="2.5" />
                <motion.g
                  animate={{ rotate: [-12, 12, -12] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ originX: '35px', originY: '12px' }}
                >
                  <line x1="4" y1="14" x2="66" y2="10" stroke="#FAF7F0" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="6" cy="14" r="5" fill="#D97742" />
                </motion.g>
              </g>

              {/* Animated Forest Trees (some standing, some cut stumps when depletionMode is toggled) */}
              {[65, 130, 195, 260, 325].map((tx, i) => {
                const isCut = depletionMode ? i >= 1 : i >= 3;
                return (
                  <g key={tx} transform={`translate(${tx}, 240)`}>
                    {isCut ? (
                      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <rect x="-8" y="72" width="16" height="18" fill="#8C6D4F" rx="2" />
                        <ellipse cx="0" cy="72" rx="8" ry="3" fill="#C9A882" />
                      </motion.g>
                    ) : (
                      <motion.g
                        animate={{ rotate: [-1.5, 1.5, -1.5] }}
                        transition={{ duration: 3.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ originX: '0px', originY: '90px' }}
                      >
                        <rect x="-6" y="45" width="12" height="45" fill="#6E4E37" />
                        <polygon points="0,-24 -32,32 32,32" fill="#2E7D5B" />
                        <polygon points="0,4 -36,56 36,56" fill="#3F9B6D" />
                      </motion.g>
                    )}
                  </g>
                );
              })}

              {/* Mining Ore Cart Moving */}
              <motion.g
                animate={{ x: [360, 445, 360] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect x="0" y="346" width="52" height="24" rx="4" fill="#D97742" />
                <polygon points="6,346 18,334 36,334 46,346" fill="#94A3B8" />
                <circle cx="12" cy="374" r="6" fill="#0F172A" stroke="#FAF7F0" strokeWidth="2" />
                <circle cx="40" cy="374" r="6" fill="#0F172A" stroke="#FAF7F0" strokeWidth="2" />
              </motion.g>
            </svg>

            {/* Scene interactive toggle */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#061822]/85 px-5 py-3 backdrop-blur-md">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5BB98C]">
                  {depletionMode ? 'Over-Extraction State' : 'Active Resource Extraction'}
                </p>
                <p className="text-xs text-[#F5F1E6]/80">
                  {depletionMode
                    ? 'Rapid logging & mining strip habitats faster than Earth can regenerate.'
                    : 'Forests, ores, and fossil fuels are extracted from natural ecosystems.'}
                </p>
              </div>
              <button
                onClick={() => setDepletionMode(!depletionMode)}
                className="rounded-full border border-[#5BB98C]/60 bg-[#5BB98C]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FAF7F0] transition hover:bg-[#5BB98C] hover:text-[#041018]"
              >
                {depletionMode ? 'Restore Canopy' : 'Simulate Depletion'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="col-span-5">
          <span className="inline-block rounded-full border border-[#5BB98C]/40 bg-[#5BB98C]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.24em] text-[#5BB98C]">
            Stage 01 • Beginning of the Line
          </span>
          <h2 className="mt-3 font-display text-[68px] leading-none tracking-wide text-[#FAF7F0]">
            EXTRACTION
          </h2>
          <p className="mt-3 font-editorial text-xl italic text-[#5BB98C]">
            “Trashing the planet before a single product is even made.”
          </p>

          <div className="mt-6 space-y-4">
            {[
              {
                title: 'Taking Natural Resources from Earth',
                text: 'Trees, water, minerals, and fossil fuels are continuously harvested to feed industrial supply.',
              },
              {
                title: 'Mining, Logging & Resource Depletion',
                text: 'Mountaintop removal, clear-cut logging, and drilling exhaust finite reserves.',
              },
              {
                title: 'Ecosystem & Habitat Destruction',
                text: 'Soil erosion, biodiversity loss, and displaced local communities follow heavy extraction.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.16 }}
                className="rounded-2xl border border-white/12 bg-[#071A26]/75 p-4 backdrop-blur-md"
              >
                <h3 className="font-heading text-lg font-bold tracking-wide text-[#FAF7F0]">{item.title}</h3>
                <p className="mt-1 text-sm text-[#F5F1E6]/78">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 7 — PRODUCTION (Factory Transformation Animation)
   ============================================================================ */
export function Slide7Production() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between px-16 py-12">
      <FloatingParticles count={20} color="#D97742" mode="embers" />

      {/* Header */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#D97742]">
            Stage 02 • Industrial Transformation
          </span>
          <h2 className="mt-1 font-display text-[62px] leading-none tracking-wide text-[#FAF7F0]">
            PRODUCTION
          </h2>
        </div>
        <p className="max-w-md text-right font-editorial text-lg italic text-[#F5F1E6]/85">
          “Toxics in, toxics out—energy, water, and synthetic chemicals transform raw materials.”
        </p>
      </div>

      {/* Central Factory Conveyor Transformation Visual */}
      <div className="relative z-10 my-auto overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#131D27] to-[#1A2029] p-6 shadow-2xl">
        <svg viewBox="0 0 1120 265" className="w-full">
          {/* Smoke clouds rising from chimneys */}
          {[435, 515].map((cx, i) => (
            <g key={cx}>
              <rect x={cx} y="24" width="28" height="82" fill="#334155" rx="3" />
              <motion.circle
                cx={cx + 14}
                cy="18"
                r="14"
                fill="#94A3B8"
                animate={{ y: [-4, -38], x: [0, 18], opacity: [0.55, 0], scale: [0.7, 1.8] }}
                transition={{ duration: 3.2, delay: i * 1.1, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.circle
                cx={cx + 14}
                cy="18"
                r="11"
                fill="#D97742"
                animate={{ y: [-4, -34], x: [0, 22], opacity: [0.45, 0], scale: [0.6, 1.6] }}
                transition={{ duration: 2.8, delay: i * 1.1 + 1.4, repeat: Infinity, ease: 'easeOut' }}
              />
            </g>
          ))}

          {/* Factory Building */}
          <path d="M380,104 L465,68 L465,104 L550,68 L550,104 L650,104 L650,210 L380,210 Z" fill="#1E293B" stroke="#D97742" strokeWidth="2.5" />
          {/* Spinning gears */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '485px', originY: '152px' }}
          >
            <circle cx="485" cy="152" r="24" fill="none" stroke="#D97742" strokeWidth="5" strokeDasharray="8 6" />
            <circle cx="485" cy="152" r="8" fill="#FAF7F0" />
          </motion.g>
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '548px', originY: '165px' }}
          >
            <circle cx="548" cy="165" r="18" fill="none" stroke="#2DD4BF" strokeWidth="4" strokeDasharray="6 5" />
            <circle cx="548" cy="165" r="6" fill="#FAF7F0" />
          </motion.g>

          {/* Conveyor belt line */}
          <rect x="40" y="210" width="1040" height="14" rx="7" fill="#0F172A" stroke="#475569" strokeWidth="2" />
          <line x1="55" y1="217" x2="1065" y2="217" stroke="#2DD4BF" strokeWidth="2.5" className="animate-conveyor" />

          {/* Moving RAW MATERIALS entering left -> into factory */}
          <motion.g
            animate={{ x: [45, 340], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
          >
            <rect x="0" y="176" width="44" height="30" rx="5" fill="#5BB98C" />
            <text x="22" y="195" textAnchor="middle" fill="#041018" fontSize="10" fontWeight="800">
              TIMBER
            </text>
          </motion.g>
          <motion.g
            animate={{ x: [45, 340], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.4, delay: 1.7, repeat: Infinity, ease: 'linear' }}
          >
            <polygon points="0,206 16,174 38,174 50,206" fill="#94A3B8" />
            <text x="25" y="196" textAnchor="middle" fill="#041018" fontSize="10" fontWeight="800">
              ORE
            </text>
          </motion.g>

          {/* Moving FINISHED PRODUCTS exiting right */}
          <motion.g
            animate={{ x: [665, 1015], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
          >
            <rect x="0" y="168" width="42" height="40" rx="6" fill="#2DD4BF" />
            <rect x="8" y="175" width="26" height="18" rx="2" fill="#071A26" />
          </motion.g>
          <motion.g
            animate={{ x: [665, 1015], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.4, delay: 1.7, repeat: Infinity, ease: 'linear' }}
          >
            <rect x="0" y="172" width="48" height="36" rx="5" fill="#EAB308" />
            <text x="24" y="195" textAnchor="middle" fill="#041018" fontSize="10" fontWeight="800">
              GOODS
            </text>
          </motion.g>

          {/* Labels */}
          <text x="195" y="252" textAnchor="middle" fill="#5BB98C" fontSize="13" fontWeight="700" letterSpacing="1.6">
            RAW MATERIALS IN
          </text>
          <text x="515" y="252" textAnchor="middle" fill="#D97742" fontSize="13" fontWeight="700" letterSpacing="1.6">
            ENERGY + CHEMICAL PROCESSING
          </text>
          <text x="860" y="252" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontWeight="700" letterSpacing="1.6">
            FINISHED PRODUCTS OUT
          </text>
        </svg>
      </div>

      {/* 4 Key Production Factors */}
      <div className="relative z-10 grid grid-cols-4 gap-5">
        {[
          {
            icon: Factory,
            title: 'Manufacturing',
            desc: 'Complex industrial refinement turns raw materials into consumer goods.',
            color: '#D97742',
          },
          {
            icon: Droplets,
            title: 'Energy & Water',
            desc: 'Massive electricity and freshwater footprints power every production line.',
            color: '#2DD4BF',
          },
          {
            icon: Flame,
            title: 'Chemicals & Toxins',
            desc: 'Synthetic dyes, flame retardants, and solvents create hazardous emissions.',
            color: '#E05A47',
          },
          {
            icon: ShieldAlert,
            title: 'Worker & Community Health',
            desc: 'Factory workers and nearby neighborhoods face direct exposure to pollutants.',
            color: '#EAB308',
          },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.14 }}
              className="rounded-2xl border border-white/12 bg-[#071A26]/80 p-4 backdrop-blur-md"
            >
              <div className="flex items-center gap-2.5">
                <Icon className="h-5 w-5" style={{ color: card.color }} />
                <h3 className="font-heading text-lg font-bold text-[#FAF7F0]">{card.title}</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#F5F1E6]/78">{card.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 8 — DISTRIBUTION
   ============================================================================ */
export function Slide8Distribution() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between px-16 py-12">
      <FloatingParticles count={18} color="#2DD4BF" />

      {/* Header */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#2DD4BF]">
            Stage 03 • Global Logistics
          </span>
          <h2 className="mt-1 font-display text-[62px] leading-none tracking-wide text-[#FAF7F0]">
            DISTRIBUTION
          </h2>
        </div>
        <div className="rounded-xl border border-[#2DD4BF]/35 bg-[#071A26]/80 px-5 py-2.5 text-right">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2DD4BF]">Core Rule of Retail</span>
          <p className="font-heading text-xl font-bold text-[#FAF7F0]">
            “Sell Fast • Keep Prices Low • Externalize Costs”
          </p>
        </div>
      </div>

      {/* Animated Global Freight & Retail Journey */}
      <div className="relative z-10 my-auto overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#082436] to-[#0B2E3E] p-6 shadow-2xl">
        <svg viewBox="0 0 1120 275" className="w-full">
          {/* Dotted global route */}
          <path d="M 80 185 Q 310 90 540 175 T 1010 180" fill="none" stroke="#2DD4BF" strokeOpacity="0.28" strokeWidth="3" strokeDasharray="7 7" />

          {/* Ocean waves on left */}
          <motion.path
            d="M0,215 Q70,198 140,215 T280,215 T420,215 L420,275 L0,275 Z"
            fill="#138A8A"
            opacity="0.32"
            animate={{ x: [0, -24, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Animated Cargo Ship */}
          <motion.g
            animate={{ x: [45, 250, 45], y: [0, -4, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="0,195 140,195 125,222 14,222" fill="#0F3C4E" stroke="#2DD4BF" strokeWidth="2" />
            <rect x="20" y="165" width="32" height="28" fill="#D97742" rx="2" />
            <rect x="56" y="165" width="32" height="28" fill="#5BB98C" rx="2" />
            <rect x="92" y="154" width="24" height="39" fill="#FAF7F0" rx="2" />
          </motion.g>

          {/* Highway & Warehouse in middle */}
          <rect x="405" y="212" width="715" height="63" fill="#0F2634" />
          <line x1="420" y1="242" x2="1100" y2="242" stroke="#EAB308" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="16 14" />

          {/* Warehouse */}
          <g transform="translate(500, 108)">
            <rect x="0" y="20" width="145" height="84" fill="#133847" stroke="#2DD4BF" strokeWidth="2" rx="4" />
            <polygon points="-8,22 72,-10 153,22" fill="#0F5C63" />
            <rect x="24" y="54" width="44" height="50" fill="#071A26" />
            <rect x="84" y="45" width="40" height="25" fill="#2DD4BF" fillOpacity="0.25" />
            <text x="72" y="122" textAnchor="middle" fill="#FAF7F0" fontSize="11" fontWeight="700">
              WAREHOUSE HUB
            </text>
          </g>

          {/* Moving Freight Truck */}
          <motion.g
            animate={{ x: [665, 845, 665] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="0" y="156" width="84" height="46" rx="4" fill="#2DD4BF" />
            <path d="M84,168 L112,168 L120,184 L120,202 L84,202 Z" fill="#FAF7F0" />
            <circle cx="22" cy="204" r="9" fill="#041018" stroke="#FAF7F0" strokeWidth="2.5" />
            <circle cx="98" cy="204" r="9" fill="#041018" stroke="#FAF7F0" strokeWidth="2.5" />
          </motion.g>

          {/* Shopping Center */}
          <g transform="translate(965, 96)">
            <rect x="0" y="26" width="125" height="90" fill="#1B4D3E" stroke="#5BB98C" strokeWidth="2" rx="6" />
            <rect x="14" y="46" width="97" height="32" fill="#EAB308" fillOpacity="0.25" stroke="#EAB308" strokeWidth="1.5" />
            <text x="62" y="66" textAnchor="middle" fill="#FAF7F0" fontSize="12" fontWeight="800">
              RETAIL MALL
            </text>
            <rect x="46" y="86" width="32" height="30" fill="#071A26" />
          </g>
        </svg>
      </div>

      {/* Bottom 3 Explanations */}
      <div className="relative z-10 grid grid-cols-3 gap-6">
        {[
          {
            title: 'Global Transportation & Logistics',
            desc: 'Container ships, cargo planes, and trucks burn vast fossil fuels moving goods across continents.',
          },
          {
            title: 'Selling at Competitive Prices',
            desc: 'Retailers slash shelf prices to boost volume—pressuring factories to cut corners.',
          },
          {
            title: 'Hidden Environmental & Social Costs',
            desc: 'Fuel emissions, low wages, and packaging waste are left off the receipt—paid by the public and planet.',
          },
        ].map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + idx * 0.15 }}
            className="rounded-2xl border border-white/12 bg-[#071A26]/80 p-5 backdrop-blur-md"
          >
            <h3 className="font-heading text-xl font-bold text-[#2DD4BF]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F1E6]/80">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
