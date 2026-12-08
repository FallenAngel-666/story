import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trees,
  Wind,
  Droplets,
  Layers,
  Trash2,
  Users,
  Home,
  AlertOctagon,
  Scale,
  Factory,
  Truck,
  Store,
  ShoppingCart,
  Recycle,
  RotateCcw,
} from 'lucide-react';
import { AnimatedEarth, FloatingLeaves, FloatingParticles, PaperCutoutHills } from '../components/Atmosphere';

/* ============================================================================
   SLIDE 13 — THE HIDDEN COST (Split-Screen: Environmental vs Human Impact)
   ============================================================================ */
export function Slide13HiddenCost() {
  const envImpacts = [
    { icon: Trees, label: 'Deforestation', detail: 'Loss of carbon-absorbing forests and wildlife corridors.' },
    { icon: Wind, label: 'Air Pollution', detail: 'Greenhouse gases and particulate emissions from factories & freight.' },
    { icon: Droplets, label: 'Water Contamination', detail: 'Industrial dyes, mining runoff, and microplastics in rivers.' },
    { icon: Layers, label: 'Resource Depletion', detail: 'Exhausting non-renewable minerals and freshwater aquifers.' },
    { icon: Trash2, label: 'Waste Generation', detail: 'Mountains of discarded single-use goods and e-waste.' },
  ];

  const humanImpacts = [
    { icon: Users, label: 'Workers’ Conditions', detail: 'Long hours, low wages, and unsafe manufacturing floors.' },
    { icon: Home, label: 'Community Displacement', detail: 'Indigenous and rural families uprooted for mines and dams.' },
    { icon: AlertOctagon, label: 'Exposure to Pollution', detail: 'Respiratory and toxic health burdens near industrial zones.' },
    { icon: Scale, label: 'Unequal Distribution of Costs', detail: 'Vulnerable regions bear the harm while distant markets enjoy low prices.' },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between px-16 py-12">
      <FloatingParticles count={16} color="#E05A47" />

      {/* Header */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#E05A47]">
            Beyond the Price Tag
          </span>
          <h2 className="mt-1 font-display text-[60px] leading-none tracking-wide text-[#FAF7F0]">
            THE HIDDEN <span className="text-[#E05A47]">COST</span>
          </h2>
        </div>
        <div className="rounded-xl border border-white/15 bg-[#071A26]/85 px-5 py-2.5 text-right">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EAB308]">Externalized Price</span>
          <p className="font-heading text-lg font-bold text-[#FAF7F0]">
            Cheap at checkout — costly to Earth &amp; humanity
          </p>
        </div>
      </div>

      {/* Split Screen */}
      <div className="relative z-10 my-auto grid grid-cols-2 gap-8">
        {/* LEFT: Environmental Impact */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl border border-[#5BB98C]/35 bg-gradient-to-br from-[#0B2A26]/90 to-[#07181E]/90 p-6 backdrop-blur-md"
        >
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-heading text-2xl font-bold tracking-wider text-[#5BB98C]">
              ENVIRONMENTAL IMPACT
            </h3>
            <span className="rounded-full bg-[#5BB98C]/20 px-3 py-0.5 text-[11px] font-bold uppercase text-[#5BB98C]">
              Planetary Toll
            </span>
          </div>
          <div className="space-y-3">
            {envImpacts.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex items-start gap-3.5 rounded-xl bg-white/[0.04] px-3.5 py-2.5"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#5BB98C]" />
                  <div>
                    <p className="font-heading text-base font-bold tracking-wide text-[#FAF7F0]">{item.label}</p>
                    <p className="text-xs text-[#F5F1E6]/75">{item.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT: Human Impact */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl border border-[#E05A47]/40 bg-gradient-to-br from-[#27181E]/90 to-[#141720]/90 p-6 backdrop-blur-md"
        >
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-heading text-2xl font-bold tracking-wider text-[#E05A47]">
              HUMAN IMPACT
            </h3>
            <span className="rounded-full bg-[#E05A47]/20 px-3 py-0.5 text-[11px] font-bold uppercase text-[#E05A47]">
              Social Toll
            </span>
          </div>
          <div className="space-y-3.5">
            {humanImpacts.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className="flex items-start gap-3.5 rounded-xl bg-white/[0.04] px-3.5 py-3"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#E05A47]" />
                  <div>
                    <p className="font-heading text-base font-bold tracking-wide text-[#FAF7F0]">{item.label}</p>
                    <p className="text-xs text-[#F5F1E6]/75">{item.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom Tagline */}
      <div className="relative z-10 text-center font-editorial text-lg italic text-[#F5F1E6]/85">
        “When a product seems unusually cheap, someone or some ecosystem elsewhere has already paid the difference.”
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 14 — THE SYSTEM BEHIND OUR EVERYDAY LIVES (Interactive Interconnected Web)
   ============================================================================ */
const SYSTEM_NODES = [
  {
    id: 'resources',
    label: 'Natural Resources',
    icon: Trees,
    x: 245,
    y: 78,
    color: '#5BB98C',
    impact: 'Higher demand forces faster extraction, pushing mines and logging deeper into fragile ecosystems.',
  },
  {
    id: 'factories',
    label: 'Factories',
    icon: Factory,
    x: 470,
    y: 78,
    color: '#D97742',
    impact: 'Cleaner factories alone still require vast raw inputs and energy if consumption keeps rising.',
  },
  {
    id: 'transport',
    label: 'Transportation',
    icon: Truck,
    x: 565,
    y: 235,
    color: '#2DD4BF',
    impact: 'Global supply chains link mines, factories, warehouses, and retail hubs across thousands of miles.',
  },
  {
    id: 'retail',
    label: 'Retail Stores',
    icon: Store,
    x: 470,
    y: 385,
    color: '#EAB308',
    impact: 'Pricing pressure and seasonal trends accelerate turnover from shelves into homes.',
  },
  {
    id: 'consumers',
    label: 'Consumers',
    icon: ShoppingCart,
    x: 245,
    y: 385,
    color: '#38BDF8',
    impact: 'Every buying, repairing, or refusing decision sends an immediate signal back upstream.',
  },
  {
    id: 'waste',
    label: 'Waste Management',
    icon: Recycle,
    x: 150,
    y: 235,
    color: '#E05A47',
    impact: 'Improving recycling alone cannot absorb an ever-growing flood of short-lived, unrepairable goods.',
  },
];

export function Slide14SystemBehindLives() {
  const [activeNode, setActiveNode] = useState(SYSTEM_NODES[0]);

  return (
    <div className="relative flex h-full w-full items-center px-16 py-12">
      <FloatingParticles count={20} color="#2DD4BF" />

      <div className="relative z-10 grid w-full grid-cols-12 items-center gap-8">
        {/* Left: Interactive Network Diagram */}
        <div className="col-span-7">
          <div className="relative h-[475px] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#061822]/85 p-4 backdrop-blur-md shadow-2xl">
            <svg viewBox="0 0 720 465" className="h-full w-full">
              {/* Connecting web lines between all 6 nodes */}
              {SYSTEM_NODES.map((a, i) =>
                SYSTEM_NODES.slice(i + 1).map((b) => {
                  const isHighlighted = activeNode.id === a.id || activeNode.id === b.id;
                  return (
                    <motion.line
                      key={`${a.id}-${b.id}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={isHighlighted ? activeNode.color : '#2DD4BF'}
                      strokeOpacity={isHighlighted ? 0.72 : 0.16}
                      strokeWidth={isHighlighted ? 2.6 : 1.2}
                      strokeDasharray={isHighlighted ? '7 5' : undefined}
                      animate={isHighlighted ? { strokeDashoffset: [24, 0] } : {}}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    />
                  );
                })
              )}

              {/* Center core */}
              <circle cx="358" cy="232" r="46" fill="#071A26" stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="2" />
              <text x="358" y="227" textAnchor="middle" fill="#2DD4BF" fontSize="11" fontWeight="800" letterSpacing="1.5">
                ONE
              </text>
              <text x="358" y="244" textAnchor="middle" fill="#FAF7F0" fontSize="12" fontWeight="800" letterSpacing="1.5">
                SYSTEM
              </text>
            </svg>

            {/* Interactive Node Buttons positioned over SVG coordinates */}
            {SYSTEM_NODES.map((node) => {
              const Icon = node.icon;
              const isSelected = activeNode.id === node.id;
              return (
                <motion.button
                  key={node.id}
                  onClick={() => setActiveNode(node)}
                  whileHover={{ scale: 1.07 }}
                  style={{
                    left: `${(node.x / 720) * 100}%`,
                    top: `${(node.y / 465) * 100}%`,
                    borderColor: isSelected ? node.color : 'rgba(255,255,255,0.18)',
                    boxShadow: isSelected ? `0 0 26px ${node.color}55` : undefined,
                  }}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-2xl border bg-[#071A26]/95 px-3.5 py-2.5 shadow-xl transition"
                >
                  <Icon className="h-5 w-5 shrink-0" style={{ color: node.color }} />
                  <span className="whitespace-nowrap font-heading text-sm font-bold tracking-wide text-[#FAF7F0]">
                    {node.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Systems Thinking Explanation */}
        <div className="col-span-5">
          <span className="inline-block rounded-full border border-[#2DD4BF]/40 bg-[#2DD4BF]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.24em] text-[#2DD4BF]">
            Systems Perspective
          </span>
          <h2 className="mt-3 font-display text-[50px] leading-[0.98] tracking-wide text-[#FAF7F0]">
            THE SYSTEM BEHIND OUR <span className="text-[#2DD4BF]">EVERYDAY LIVES</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#F5F1E6]/82">
            Every stage is tightly linked. Changing only one piece—such as recycling more while still over-extracting and over-consuming—cannot solve a system-wide crisis.
          </p>

          {/* Active node detail */}
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-2xl border bg-[#071A26]/90 p-5 backdrop-blur-md"
            style={{ borderColor: `${activeNode.color}66` }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: activeNode.color }}>
                Selected Node
              </span>
              <span className="text-[11px] text-white/50">Click any node in the web</span>
            </div>
            <h3 className="mt-1 font-heading text-2xl font-bold text-[#FAF7F0]">{activeNode.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F1E6]/85">{activeNode.impact}</p>
          </motion.div>

          <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-[#2DD4BF]">
            Real transformation requires redesigning materials, manufacturing, business models, and consumption together.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 15 — RETHINK THE WAY WE CONSUME (Dramatic Contrast + Interactive Morph)
   ============================================================================ */
export function Slide15Rethink() {
  const [shift, setShift] = useState(65); // 0 = Problem, 100 = Better Approach

  const problemPoints = [
    'Excessive consumption',
    'Fast production',
    'Deforestation',
    'Pollution',
    'Landfills and waste',
  ];

  const betterPoints = [
    'Responsible consumption',
    'Reuse and repair',
    'Sustainable manufacturing',
    'Resource conservation',
    'Cleaner environments',
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between px-16 py-11">
      <FloatingLeaves count={10} color="#5BB98C" />

      {/* Header + Interactive Transformation Slider */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#5BB98C]">
            The Turning Point
          </span>
          <h2 className="mt-1 font-display text-[56px] leading-none tracking-wide text-[#FAF7F0]">
            RETHINK THE WAY WE <span className="text-[#5BB98C]">CONSUME</span>
          </h2>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-[#071A26]/85 px-5 py-3 backdrop-blur-md">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E05A47]">Problem</span>
          <input
            type="range"
            min="0"
            max="100"
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            aria-label="Transform world from problem to sustainable approach"
            className="h-2 w-40 cursor-pointer accent-[#5BB98C]"
          />
          <span className="text-xs font-bold uppercase tracking-wider text-[#5BB98C]">Better World</span>
        </div>
      </div>

      {/* Contrasting Two Worlds Stage */}
      <div className="relative z-10 my-auto grid grid-cols-12 gap-6">
        {/* LEFT SIDE — THE PROBLEM */}
        <motion.div
          animate={{ opacity: 1 - (shift / 100) * 0.52, scale: 1 - (shift / 100) * 0.03 }}
          className="col-span-5 rounded-3xl border border-[#E05A47]/45 bg-gradient-to-br from-[#2A191B] to-[#17181E] p-6 shadow-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-heading text-2xl font-bold tracking-wider text-[#E05A47]">THE PROBLEM</h3>
            <span className="rounded-full bg-[#E05A47]/20 px-3 py-0.5 text-[10px] font-bold uppercase text-[#E05A47]">
              Linear Trap
            </span>
          </div>
          <ul className="space-y-2.5">
            {problemPoints.map((pt) => (
              <li key={pt} className="flex items-center gap-3 rounded-xl bg-black/25 px-4 py-2.5 text-sm text-[#F5F1E6]/85">
                <span className="h-2 w-2 rounded-full bg-[#E05A47]" />
                {pt}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CENTER ANIMATED TRANSFORMATION SCENE */}
        <div className="col-span-2 flex flex-col items-center justify-center">
          <div className="relative flex h-56 w-full flex-col items-center justify-center rounded-3xl border border-white/15 bg-[#061822]/85 p-3 text-center">
            <svg viewBox="0 0 120 120" className="h-28 w-28">
              <circle
                cx="60"
                cy="60"
                r="46"
                fill={shift > 50 ? '#1B4D3E' : '#3A2322'}
                stroke={shift > 50 ? '#5BB98C' : '#E05A47'}
                strokeWidth="3"
              />
              {/* Morphing sprout / tree */}
              <motion.path
                d="M60,92 L60,44"
                stroke="#FAF7F0"
                strokeWidth="4"
                strokeLinecap="round"
                animate={{ pathLength: 0.35 + (shift / 100) * 0.65 }}
              />
              <motion.path
                d="M60,64 C44,58 38,44 46,34 C56,40 60,52 60,64 Z"
                fill="#5BB98C"
                animate={{ scale: 0.4 + (shift / 100) * 0.7, opacity: 0.25 + (shift / 100) * 0.75 }}
                style={{ originX: '60px', originY: '64px' }}
              />
              <motion.path
                d="M60,54 C76,48 82,34 74,24 C64,30 60,42 60,54 Z"
                fill="#2DD4BF"
                animate={{ scale: 0.4 + (shift / 100) * 0.7, opacity: 0.25 + (shift / 100) * 0.75 }}
                style={{ originX: '60px', originY: '54px' }}
              />
            </svg>
            <p className="mt-2 font-heading text-sm font-bold tracking-wider text-[#FAF7F0]">
              {shift}% SHIFTED
            </p>
            <p className="text-[10px] text-white/60">Drag slider to morph</p>
          </div>
        </div>

        {/* RIGHT SIDE — A BETTER APPROACH */}
        <motion.div
          animate={{ opacity: 0.55 + (shift / 100) * 0.45, scale: 0.97 + (shift / 100) * 0.04 }}
          className="col-span-5 rounded-3xl border border-[#5BB98C]/50 bg-gradient-to-br from-[#0F3830] to-[#082228] p-6 shadow-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-heading text-2xl font-bold tracking-wider text-[#5BB98C]">A BETTER APPROACH</h3>
            <span className="rounded-full bg-[#5BB98C]/20 px-3 py-0.5 text-[10px] font-bold uppercase text-[#5BB98C]">
              Conscious Shift
            </span>
          </div>
          <ul className="space-y-2.5">
            {betterPoints.map((pt) => (
              <li key={pt} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-4 py-2.5 text-sm text-[#FAF7F0]">
                <span className="h-2 w-2 rounded-full bg-[#5BB98C]" />
                {pt}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Main Message Banner */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 rounded-2xl border border-[#2DD4BF]/40 bg-[#071A26]/90 px-8 py-4 text-center backdrop-blur-md"
      >
        <p className="font-heading text-2xl font-bold tracking-[0.06em] text-[#FAF7F0]">
          “CHANGE DOESN&apos;T BEGIN IN THE FACTORY.{' '}
          <span className="text-[#5BB98C]">IT BEGINS WITH THE CHOICES WE MAKE.</span>”
        </p>
      </motion.div>
    </div>
  );
}

/* ============================================================================
   SLIDE 16 — THE FINAL MESSAGE
   ============================================================================ */
export function Slide16FinalMessage() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-16 text-center">
      <PaperCutoutHills primary="#082430" secondary="#0E3940" accent="#194B3D" />
      <FloatingLeaves count={14} color="#5BB98C" />
      <FloatingParticles count={28} color="#2DD4BF" />

      <motion.div
        initial={{ scale: 0.78, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20"
      >
        <AnimatedEarth size={230} glowColor="#5BB98C" showRings />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.85 }}
        className="relative z-20 mt-6 max-w-4xl font-display text-[56px] leading-[1.02] tracking-wide text-[#FAF7F0] drop-shadow-[0_10px_28px_rgba(0,0,0,0.6)]"
      >
        “THE WORLD HAS ENOUGH FOR EVERYONE&apos;S <span className="text-[#5BB98C]">NEEDS</span>, BUT NOT EVERYONE&apos;S{' '}
        <span className="text-[#D97742]">GREED</span>.”
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.8 }}
        className="relative z-20 mt-5 font-editorial text-2xl italic text-[#2DD4BF]"
      >
        Every purchase is a choice. Every choice has an impact.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="relative z-20 mt-4 max-w-2xl text-sm text-[#F5F1E6]/80"
      >
        Buy less, choose durability, repair what you own, and respect the ecosystems and people behind every object.
      </motion.p>
    </div>
  );
}

/* ============================================================================
   SLIDE 17 — THANK YOU
   ============================================================================ */
export function Slide17ThankYou({ onRestart }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-16 text-center">
      <PaperCutoutHills primary="#061D28" secondary="#0D343C" accent="#16453A" />
      <FloatingLeaves count={18} color="#5BB98C" />
      <FloatingParticles count={26} color="#2DD4BF" />

      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0 }}
        className="relative z-20"
      >
        <AnimatedEarth size={215} glowColor="#2DD4BF" showRings />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.85 }}
        className="relative z-20 mt-5"
      >
        <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#2DD4BF]">End of Documentary</p>
        <h2 className="mt-1 font-display text-[88px] leading-none tracking-[0.06em] text-[#FAF7F0]">
          THANK YOU!
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.8 }}
        className="relative z-20 mt-5 rounded-2xl border border-white/15 bg-[#071A26]/80 px-10 py-4 backdrop-blur-md shadow-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#5BB98C]">Presented by</p>
        <p className="mt-1 font-heading text-3xl font-bold tracking-wider text-[#FAF7F0]">
          SWATHI NANDHANA M
        </p>
        <p className="mt-0.5 text-sm font-medium tracking-wide text-[#2DD4BF]">
          B.Tech – Biomedical Engineering
        </p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={onRestart}
        className="relative z-20 mt-6 flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FAF7F0] transition hover:border-[#2DD4BF] hover:bg-[#2DD4BF]/20"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Replay From Beginning
      </motion.button>
    </div>
  );
}
