import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export function FloatingParticles({ count = 24, color = '#2DD4BF', mode = 'ambient' }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((i * 7919 + 12347) % 233280) / 233280;
      const r3 = ((i * 3571 + 65537) % 233280) / 233280;
      return {
        id: i,
        x: 4 + r1 * 92,
        y: 6 + r2 * 88,
        size: mode === 'embers' ? 2.5 + r3 * 4 : 2 + r3 * 5,
        duration: 6 + r1 * 8,
        delay: r2 * 4,
        driftX: (r3 - 0.5) * 40,
      };
    });
  }, [count, mode]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: color,
            boxShadow: `0 0 ${p.size * 3}px ${color}66`,
          }}
          animate={{
            y: [0, -28, 0],
            x: [0, p.driftX, 0],
            opacity: [0.15, 0.75, 0.15],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export function AnimatedEarth({ size = 260, glowColor = '#2DD4BF', showRings = true, className = '' }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {/* Outer atmospheric aura */}
      <motion.div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ background: `radial-gradient(circle, ${glowColor}44 0%, transparent 70%)` }}
        animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {showRings && (
        <motion.svg
          viewBox="0 0 300 300"
          className="absolute inset-[-14%] h-[128%] w-[128%] pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="150"
            cy="150"
            r="138"
            fill="none"
            stroke={glowColor}
            strokeOpacity="0.24"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle cx="150" cy="12" r="4" fill="#F5F1E6" opacity="0.85" />
          <circle cx="288" cy="150" r="3" fill={glowColor} opacity="0.9" />
          <circle cx="52" cy="248" r="3.5" fill="#5BB98C" opacity="0.85" />
        </motion.svg>
      )}

      {/* Earth SVG */}
      <svg viewBox="0 0 220 220" className="relative z-10 h-full w-full drop-shadow-[0_18px_45px_rgba(0,0,0,0.6)]">
        <defs>
          <radialGradient id="earthOceanGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1CA3A3" />
            <stop offset="52%" stopColor="#0D4F6B" />
            <stop offset="100%" stopColor="#051B29" />
          </radialGradient>
          <clipPath id="earthClip">
            <circle cx="110" cy="110" r="88" />
          </clipPath>
          <radialGradient id="earthAtmosphere" cx="35%" cy="30%" r="75%">
            <stop offset="65%" stopColor="transparent" />
            <stop offset="92%" stopColor="#2DD4BF44" />
            <stop offset="100%" stopColor="#2DD4BF88" />
          </radialGradient>
        </defs>

        {/* Globe base */}
        <circle cx="110" cy="110" r="88" fill="url(#earthOceanGrad)" />

        {/* Rotating continents inside clipPath */}
        <g clipPath="url(#earthClip)">
          <motion.g
            animate={{ x: [-140, 140] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          >
            {/* Stylized paper-cutout continents */}
            <path
              d="M35,55 Q58,42 75,62 Q88,78 72,96 Q58,112 64,135 Q45,148 32,126 Q18,98 35,55 Z"
              fill="#2E7D5B"
              opacity="0.92"
            />
            <path
              d="M112,48 Q145,35 168,54 Q182,72 162,92 Q142,102 148,125 Q132,145 112,132 Q96,105 112,48 Z"
              fill="#3F9B6D"
              opacity="0.9"
            />
            <path
              d="M192,85 Q215,72 232,96 Q242,122 216,138 Q195,145 186,118 Z"
              fill="#2E7D5B"
              opacity="0.88"
            />
            <path
              d="M-65,78 Q-38,60 -20,86 Q-8,114 -34,136 Q-58,142 -72,115 Z"
              fill="#3F9B6D"
              opacity="0.88"
            />
            {/* Soft clouds */}
            <ellipse cx="75" cy="70" rx="28" ry="7" fill="#FAF7F0" opacity="0.22" />
            <ellipse cx="165" cy="128" rx="34" ry="8" fill="#FAF7F0" opacity="0.2" />
            <ellipse cx="20" cy="145" rx="24" ry="6" fill="#FAF7F0" opacity="0.18" />
          </motion.g>
        </g>

        {/* Rim light & shadow */}
        <circle cx="110" cy="110" r="88" fill="url(#earthAtmosphere)" />
        <circle cx="110" cy="110" r="88" fill="none" stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function PaperCutoutHills({ primary = '#0B2838', secondary = '#123F4B', accent = '#1B4D3E' }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] overflow-hidden">
      <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0,170 C240,95 430,235 720,165 C980,102 1210,205 1440,130 L1440,360 L0,360 Z"
          fill={primary}
          opacity="0.82"
        />
        <path
          d="M0,225 C310,165 560,275 860,210 C1120,152 1280,245 1440,195 L1440,360 L0,360 Z"
          fill={secondary}
          opacity="0.9"
        />
        <path
          d="M0,280 C260,245 520,315 810,270 C1060,232 1260,295 1440,265 L1440,360 L0,360 Z"
          fill={accent}
          opacity="0.95"
        />
      </svg>
    </div>
  );
}

export function FloatingLeaves({ count = 10, color = '#5BB98C' }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: 6 + ((i * 11.3) % 88),
        y: 10 + ((i * 17.7) % 78),
        rot: (i * 37) % 360,
        dur: 7 + (i % 5) * 1.4,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {leaves.map((l) => (
        <motion.svg
          key={l.id}
          viewBox="0 0 28 28"
          className="absolute h-5 w-5 opacity-45"
          style={{ left: `${l.x}%`, top: `${l.y}%` }}
          animate={{
            y: [-12, 16, -12],
            x: [-8, 12, -8],
            rotate: [l.rot, l.rot + 25, l.rot],
          }}
          transition={{ duration: l.dur, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M4,24 C4,10 14,4 24,4 C24,14 18,24 4,24 Z" fill={color} />
          <path d="M5,23 L20,8" stroke="#FAF7F0" strokeWidth="1" strokeOpacity="0.45" />
        </motion.svg>
      ))}
    </div>
  );
}
