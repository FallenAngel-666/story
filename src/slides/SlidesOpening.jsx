import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Leaf, Factory, Globe2 } from 'lucide-react';
import { AnimatedEarth, FloatingLeaves, FloatingParticles, PaperCutoutHills } from '../components/Atmosphere';

/* ============================================================================
   SLIDE 1 — CINEMATIC OPENING
   ============================================================================ */
export function Slide1Opening({ onNext }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-12 text-center">
      {/* Initial dark screen fade-out curtain */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-30 bg-[#02060A]"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
      />

      <FloatingParticles count={34} color="#2DD4BF" />
      <FloatingParticles count={14} color="#D97742" />

      {/* Orbiting resource/product/consumption particles around Earth */}
      <div className="relative flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <AnimatedEarth size={270} glowColor="#2DD4BF" showRings />
        </motion.div>

        {/* Orbiting micro-badges representing Resources, Products, Consumption */}
        {[
          { label: 'Resources', angle: -32, radius: 195, color: '#5BB98C', delay: 1.2 },
          { label: 'Products', angle: 28, radius: 205, color: '#2DD4BF', delay: 1.4 },
          { label: 'Consumption', angle: 158, radius: 198, color: '#D97742', delay: 1.6 },
        ].map((item) => {
          const rad = (item.angle * Math.PI) / 180;
          const x = Math.cos(rad) * item.radius;
          const y = Math.sin(rad) * item.radius * 0.62;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { delay: item.delay, duration: 0.7 },
                scale: { delay: item.delay, duration: 0.7 },
                y: { delay: item.delay + 0.7, duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              className="absolute z-20 flex items-center gap-2 rounded-full border border-white/15 bg-[#071A26]/85 px-3.5 py-1.5 backdrop-blur-md shadow-lg"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F0]">
                {item.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Documentary Title */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mt-6"
      >
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.38em] text-[#2DD4BF]">
          An Interactive Environmental Documentary
        </p>
        <h1 className="font-display text-[84px] leading-[0.92] tracking-[0.04em] text-[#FAF7F0] drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)]">
          THE STORY OF <span className="text-[#2DD4BF]">STUFF</span>
        </h1>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.55, duration: 0.9 }}
        className="relative z-20 mt-3 max-w-2xl font-editorial text-xl italic text-[#F5F1E6]/85"
      >
        “The Hidden Journey Behind Everything We Consume”
      </motion.p>

      {/* Inspired by + CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.8 }}
        className="relative z-20 mt-7 flex items-center gap-5"
      >
        <span className="text-xs uppercase tracking-[0.22em] text-[#F5F1E6]/55">
          Inspired by Annie Leonard &amp; The Story of Stuff Project
        </span>
        <button
          onClick={onNext}
          className="group flex items-center gap-2 rounded-full border border-[#2DD4BF]/50 bg-[#2DD4BF]/15 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FAF7F0] transition hover:bg-[#2DD4BF] hover:text-[#041018]"
        >
          Begin Documentary
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </motion.div>
    </div>
  );
}

/* ============================================================================
   SLIDE 2 — PRESENTER INTRODUCTION
   ============================================================================ */
export function Slide2Presenter() {
  const nameChars = 'SWATHI NANDHANA M'.split('');

  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden px-20">
      <PaperCutoutHills primary="#082430" secondary="#0F3B43" accent="#184C3E" />
      <FloatingLeaves count={12} color="#5BB98C" />
      <FloatingParticles count={20} color="#2DD4BF" />

      {/* Subtle biomedical + ecological wave ribbon */}
      <svg
        viewBox="0 0 1280 220"
        className="pointer-events-none absolute inset-x-0 top-[14%] h-40 w-full opacity-25"
      >
        <motion.path
          d="M0,120 L280,120 L320,65 L355,165 L395,35 L430,185 L465,120 L1280,120"
          fill="none"
          stroke="#2DD4BF"
          strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
      </svg>

      <div className="relative z-20 grid grid-cols-12 items-center gap-10">
        {/* Left: Letter-by-letter presenter reveal */}
        <div className="col-span-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#5BB98C]/40 bg-[#1B4D3E]/50 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#5BB98C]" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#FAF7F0]">
              Presenter Introduction
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="font-editorial text-2xl italic text-[#2DD4BF]"
          >
            Presented by Swathi Nandhana M
          </motion.p>

          {/* Letter-by-letter kinetic title */}
          <div className="mt-3 flex flex-wrap items-baseline">
            {nameChars.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 40, rotateX: -65 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  delay: 0.4 + idx * 0.045,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`font-display text-[76px] leading-none tracking-[0.04em] ${
                  char === ' ' ? 'w-5' : 'text-[#FAF7F0]'
                }`}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.25, duration: 0.8, ease: 'easeOut' }}
            className="my-5 h-[2px] w-72 origin-left bg-gradient-to-r from-[#2DD4BF] via-[#5BB98C] to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.7 }}
            className="flex items-center gap-4"
          >
            <div className="rounded-xl border border-white/15 bg-[#071A26]/75 px-5 py-3 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5BB98C]">
                Academic Discipline
              </p>
              <p className="mt-0.5 font-heading text-2xl font-bold tracking-wide text-[#FAF7F0]">
                B.Tech – Biomedical Engineering
              </p>
            </div>
            <div className="max-w-sm text-sm leading-relaxed text-[#F5F1E6]/80">
              Exploring how human health, engineering design, and planetary ecosystems are deeply intertwined in the lifecycle of everyday objects.
            </div>
          </motion.div>
        </div>

        {/* Right: Documentary emblem + Earth */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1.0 }}
          className="col-span-4 flex flex-col items-center"
        >
          <div className="relative rounded-3xl border border-white/12 bg-[#071A26]/70 p-7 backdrop-blur-md shadow-2xl">
            <AnimatedEarth size={215} glowColor="#5BB98C" showRings />
            <div className="mt-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#2DD4BF]">
                Materials Economy Seminar
              </p>
              <p className="mt-1 font-editorial text-sm italic text-[#F5F1E6]/75">
                Science • Ecology • Conscious Living
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 3 — THE QUESTION (Animated Room with Floating Objects)
   ============================================================================ */
const ROOM_ITEMS = [
  {
    id: 'phone',
    name: 'Mobile Phone',
    origin: '30+ minerals, rare earths & global assembly',
    x: 135,
    y: 135,
    color: '#2DD4BF',
    delay: 0.35,
  },
  {
    id: 'clothes',
    name: 'Clothes',
    origin: '2,700L of water per cotton shirt + synthetic dyes',
    x: 420,
    y: 110,
    color: '#EAB308',
    delay: 0.55,
  },
  {
    id: 'furniture',
    name: 'Furniture',
    origin: 'Harvested timber, adhesives & varnishes',
    x: 110,
    y: 325,
    color: '#D97742',
    delay: 0.75,
  },
  {
    id: 'food',
    name: 'Packaged Food',
    origin: 'Agricultural land, single-use plastic & freight',
    x: 430,
    y: 315,
    color: '#5BB98C',
    delay: 0.95,
  },
  {
    id: 'electronics',
    name: 'Electronics',
    origin: 'Plastics, copper wiring, silicon & lithium',
    x: 275,
    y: 225,
    color: '#38BDF8',
    delay: 1.15,
  },
];

function RoomObjectIcon({ id, color }) {
  switch (id) {
    case 'phone':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="18" y="8" width="28" height="48" rx="5" fill="#0B2838" stroke={color} strokeWidth="2.5" />
          <rect x="22" y="14" width="20" height="32" rx="2" fill={color} fillOpacity="0.22" />
          <circle cx="32" cy="51" r="2" fill={color} />
        </svg>
      );
    case 'clothes':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path
            d="M20,14 L10,22 L16,30 L21,26 L21,50 L43,50 L43,26 L48,30 L54,22 L44,14 L38,18 Q32,22 26,18 Z"
            fill={color}
            fillOpacity="0.25"
            stroke={color}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'furniture':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path
            d="M16,32 L48,32 L48,42 L16,42 Z M20,16 L44,16 L46,32 L18,32 Z"
            fill={color}
            fillOpacity="0.25"
            stroke={color}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="20" y1="42" x2="18" y2="52" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <line x1="44" y1="42" x2="46" y2="52" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'food':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <path d="M22,20 L42,20 L39,50 L25,50 Z" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="2.5" />
          <path d="M19,20 L45,20 L42,14 L22,14 Z" fill={color} fillOpacity="0.45" stroke={color} strokeWidth="2" />
          <circle cx="32" cy="34" r="5" fill={color} opacity="0.7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12">
          <rect x="10" y="16" width="44" height="28" rx="4" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2.5" />
          <path d="M8,48 L56,48" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <rect x="26" y="44" width="12" height="4" fill={color} />
        </svg>
      );
  }
}

export function Slide3Question() {
  const [selected, setSelected] = useState(ROOM_ITEMS[0]);

  return (
    <div className="relative flex h-full w-full items-center px-16 py-12">
      <FloatingParticles count={22} color="#2DD4BF" />

      <div className="grid w-full grid-cols-12 items-center gap-10">
        {/* Left text */}
        <div className="col-span-5">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full border border-[#2DD4BF]/40 bg-[#2DD4BF]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.24em] text-[#2DD4BF]"
          >
            Chapter 01 • Everyday Curiosity
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-4 font-display text-[56px] leading-[0.98] tracking-wide text-[#FAF7F0]"
          >
            HAVE YOU EVER <span className="text-[#2DD4BF]">WONDERED</span>...
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.7 }}
            className="mt-4 font-editorial text-2xl italic leading-snug text-[#F5F1E6]/90"
          >
            “Where all the stuff in your life actually comes from—and where it goes when you’re done with it?”
          </motion.p>

          {/* Interactive inspector card */}
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-7 rounded-2xl border border-white/15 bg-[#071A26]/80 p-5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: selected.color }}>
                Inspecting Object
              </span>
              <span className="text-[11px] text-white/50">Click any floating item</span>
            </div>
            <h3 className="mt-1 font-heading text-2xl font-bold text-[#FAF7F0]">{selected.name}</h3>
            <p className="mt-1 text-sm text-[#F5F1E6]/80">{selected.origin}</p>
          </motion.div>
        </div>

        {/* Right animated room with floating items */}
        <div className="col-span-7">
          <div className="relative h-[470px] w-full overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#0A2533] to-[#06151E] shadow-2xl">
            {/* Illustrated isometric room backdrop */}
            <svg viewBox="0 0 640 470" className="absolute inset-0 h-full w-full">
              {/* Room walls & window */}
              <polygon points="0,0 640,0 640,340 0,340" fill="#0B2A3A" />
              <polygon points="0,340 640,340 640,470 0,470" fill="#133D47" />
              {/* Sunlight window */}
              <rect x="215" y="42" width="210" height="150" rx="10" fill="#138A8A" fillOpacity="0.22" stroke="#2DD4BF" strokeOpacity="0.35" strokeWidth="2" />
              <line x1="320" y1="42" x2="320" y2="192" stroke="#2DD4BF" strokeOpacity="0.28" strokeWidth="2" />
              <line x1="215" y1="117" x2="425" y2="117" stroke="#2DD4BF" strokeOpacity="0.28" strokeWidth="2" />
              {/* Warm floor rug */}
              <ellipse cx="320" cy="405" rx="220" ry="38" fill="#1B4D3E" opacity="0.65" />
            </svg>

            {/* Floating objects entering the room */}
            {ROOM_ITEMS.map((item) => {
              const isSelected = selected.id === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  initial={{ opacity: 0, y: 70, scale: 0.6 }}
                  animate={{
                    opacity: 1,
                    y: [0, -10, 0],
                    scale: isSelected ? 1.08 : 1,
                  }}
                  transition={{
                    opacity: { delay: item.delay, duration: 0.65 },
                    scale: { duration: 0.25 },
                    y: { delay: item.delay + 0.65, duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  style={{ left: item.x, top: item.y }}
                  className={`absolute flex flex-col items-center rounded-2xl border px-4 py-3 backdrop-blur-md transition ${
                    isSelected
                      ? 'border-[#2DD4BF] bg-[#071A26]/95 shadow-[0_0_25px_rgba(45,212,191,0.3)]'
                      : 'border-white/15 bg-[#071A26]/75 hover:border-white/40'
                  }`}
                >
                  <RoomObjectIcon id={item.id} color={item.color} />
                  <span className="mt-1.5 font-heading text-sm font-bold tracking-wider text-[#FAF7F0]">
                    {item.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 4 — THE BIG PICTURE (The Materials Economy)
   ============================================================================ */
export function Slide4BigPicture() {
  const milestones = [
    {
      icon: Leaf,
      title: 'Ecosystems & Forests',
      desc: 'Every product begins as timber, minerals, water, and energy drawn from living habitats.',
      color: '#5BB98C',
    },
    {
      icon: Factory,
      title: 'Communities & Workers',
      desc: 'Millions of people extract, refine, assemble, and transport our everyday items.',
      color: '#2DD4BF',
    },
    {
      icon: Globe2,
      title: 'The Materials Economy',
      desc: 'An interconnected global system linking every purchase to planetary and social impact.',
      color: '#D97742',
    },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between px-16 py-12">
      <PaperCutoutHills primary="#08242E" secondary="#0E383F" accent="#17473A" />
      <FloatingParticles count={18} color="#5BB98C" />

      {/* Header */}
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.26em] text-[#5BB98C]">
            Chapter 02 • The Materials Economy
          </span>
          <h2 className="mt-1 font-display text-[60px] leading-none tracking-wide text-[#FAF7F0]">
            THE BIG <span className="text-[#5BB98C]">PICTURE</span>
          </h2>
        </div>
        <p className="max-w-md text-right font-editorial text-lg italic text-[#F5F1E6]/85">
          “Nothing we buy appears out of nowhere. Every object carries an invisible footprint.”
        </p>
      </div>

      {/* Central visual journey connecting everyday products to environmental & social impacts */}
      <div className="relative z-10 my-auto rounded-3xl border border-white/12 bg-[#061822]/75 p-7 backdrop-blur-md">
        <svg viewBox="0 0 1080 185" className="w-full overflow-visible">
          {/* Animated connecting documentary journey path */}
          <motion.path
            d="M 95 95 C 260 20, 420 165, 560 95 C 710 25, 850 155, 985 95"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="3"
            strokeDasharray="8 8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.0, ease: 'easeInOut' }}
          />

          {/* Animated pulse dot travelling the path */}
          <motion.circle
            r="6"
            fill="#FAF7F0"
            filter="drop-shadow(0 0 8px #2DD4BF)"
            animate={{
              cx: [95, 325, 560, 775, 985],
              cy: [95, 65, 95, 118, 95],
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {[
            { x: 95, y: 95, label: 'EARTH RESOURCES', sub: 'Forests • Mines • Water', color: '#5BB98C' },
            { x: 380, y: 95, label: 'FACTORIES & LABOR', sub: 'Energy • Chemicals • People', color: '#2DD4BF' },
            { x: 690, y: 95, label: 'EVERYDAY STUFF', sub: 'Phones • Clothes • Plastics', color: '#EAB308' },
            { x: 985, y: 95, label: 'LASTING IMPACT', sub: 'Communities & Ecosystems', color: '#D97742' },
          ].map((node, i) => (
            <motion.g
              key={node.label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.25, duration: 0.5 }}
            >
              <circle cx={node.x} cy={node.y} r="36" fill="#071A26" stroke={node.color} strokeWidth="3" />
              <circle cx={node.x} cy={node.y} r="14" fill={node.color} opacity="0.85" />
              <text
                x={node.x}
                y={node.y + 56}
                textAnchor="middle"
                fill="#FAF7F0"
                fontSize="13"
                fontWeight="700"
                letterSpacing="1.5"
              >
                {node.label}
              </text>
              <text x={node.x} y={node.y + 74} textAnchor="middle" fill="#F5F1E6" opacity="0.65" fontSize="11">
                {node.sub}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>

      {/* 3 Pillars */}
      <div className="relative z-10 grid grid-cols-3 gap-6">
        {milestones.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.18 }}
              className="rounded-2xl border border-white/12 bg-[#071A26]/80 p-5 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${m.color}22`, color: m.color }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-xl font-bold tracking-wide text-[#FAF7F0]">{m.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F1E6]/78">{m.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
