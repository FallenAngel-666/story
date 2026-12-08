import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play } from 'lucide-react';
import { SLIDES_META } from '../data/slidesData';

export default function OverviewModal({ isOpen, onClose, currentIndex, onSelectSlide }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#041018]/92 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#2DD4BF]">
                Documentary Storyboard
              </p>
              <h2 className="font-heading text-2xl font-bold tracking-wide text-[#FAF7F0]">
                ALL 17 SCENES — THE STORY OF STUFF
              </h2>
            </div>
            <button
              onClick={onClose}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F1E6] transition hover:border-[#2DD4BF]/60 hover:bg-[#2DD4BF]/15"
            >
              <X className="h-4 w-4" />
              Close (Esc)
            </button>
          </div>

          <div className="custom-scroll flex-1 overflow-y-auto p-6">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {SLIDES_META.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <motion.button
                    key={slide.id}
                    whileHover={{ y: -4, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => {
                      onSelectSlide(idx);
                      onClose();
                    }}
                    className={`group relative flex aspect-video flex-col justify-between overflow-hidden rounded-xl border p-4 text-left transition ${
                      isActive
                        ? 'border-[#2DD4BF] ring-2 ring-[#2DD4BF]/40'
                        : 'border-white/12 hover:border-[#2DD4BF]/50'
                    } bg-gradient-to-br ${slide.bgClass}`}
                  >
                    <div className="film-grain absolute inset-0 opacity-60" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em]"
                        style={{
                          backgroundColor: `${slide.accent}22`,
                          color: slide.accent,
                          border: `1px solid ${slide.accent}44`,
                        }}
                      >
                        {slide.chapter}
                      </span>
                      <span className="font-heading text-sm font-bold text-white/50">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="font-heading text-xl font-bold leading-tight tracking-wide text-[#FAF7F0] group-hover:text-[#2DD4BF] transition-colors">
                        {slide.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#F5F1E6]/70">
                        {slide.subtitle}
                      </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between pt-2 text-[11px] font-medium text-white/55">
                      <span>{isActive ? 'Currently Playing' : 'Jump to scene'}</span>
                      <Play className="h-3.5 w-3.5 text-[#2DD4BF] opacity-0 transition group-hover:opacity-100" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
