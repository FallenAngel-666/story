import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  LayoutGrid,
  Maximize2,
  Minimize2,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import { SLIDES_META } from './data/slidesData';
import PresentationStage from './components/PresentationStage';
import OverviewModal from './components/OverviewModal';
import { Slide1Opening, Slide2Presenter, Slide3Question, Slide4BigPicture } from './slides/SlidesOpening';
import {
  Slide5LinearSystem,
  Slide6Extraction,
  Slide7Production,
  Slide8Distribution,
} from './slides/SlidesSystemAndStages1';
import {
  Slide9Consumption,
  Slide10PlannedObsolescence,
  Slide11PerceivedObsolescence,
  Slide12Disposal,
} from './slides/SlidesStages2AndObsolescence';
import {
  Slide13HiddenCost,
  Slide14SystemBehindLives,
  Slide15Rethink,
  Slide16FinalMessage,
  Slide17ThankYou,
} from './slides/SlidesImpactAndClosing';
import { downloadStoryOfStuffPptx } from './utils/pptxBuilder';

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);
  const [exportState, setExportState] = useState('idle'); // 'idle' | 'generating' | 'done'
  const rootRef = useRef(null);
  const touchStartX = useRef(null);

  const totalSlides = SLIDES_META.length;
  const activeMeta = SLIDES_META[currentIdx];

  const goTo = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
      if (clamped === currentIdx) return;
      setDirection(clamped > currentIdx ? 1 : -1);
      setCurrentIdx(clamped);
    },
    [currentIdx, totalSlides]
  );

  const goNext = useCallback(() => {
    if (currentIdx < totalSlides - 1) {
      setDirection(1);
      setCurrentIdx((i) => i + 1);
    }
  }, [currentIdx, totalSlides]);

  const goPrev = useCallback(() => {
    if (currentIdx > 0) {
      setDirection(-1);
      setCurrentIdx((i) => i - 1);
    }
  }, [currentIdx]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (rootRef.current?.requestFullscreen) {
          await rootRef.current.requestFullscreen();
        }
        setPresentationMode(true);
      } else {
        await document.exitFullscreen();
        setPresentationMode(false);
      }
    } catch {
      // Fallback presentation mode if fullscreen API is blocked in an embedded preview
      setPresentationMode((v) => !v);
    }
  }, []);

  const exitPresentation = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen exit errors
    }
    setPresentationMode(false);
    setOverviewOpen(true);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (!fs) setPresentationMode(false);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target?.tagName === 'INPUT') return;
      if (e.key === 'Escape') {
        if (overviewOpen) setOverviewOpen(false);
        else if (presentationMode && !document.fullscreenElement) setPresentationMode(false);
        return;
      }
      if (overviewOpen) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        if (document.activeElement instanceof HTMLElement && document.activeElement.tagName === 'BUTTON') {
          document.activeElement.blur();
        }
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        goTo(0);
      } else if (e.key === 'End') {
        goTo(totalSlides - 1);
      } else if (e.key.toLowerCase() === 'g') {
        setOverviewOpen(true);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [overviewOpen, presentationMode, goNext, goPrev, goTo, totalSlides, toggleFullscreen]);

  const handleDownloadPptx = async () => {
    if (exportState === 'generating') return;
    setExportState('generating');
    try {
      await downloadStoryOfStuffPptx();
      setExportState('done');
      setTimeout(() => setExportState('idle'), 2800);
    } catch {
      // Fallback to pre-generated public file
      const link = document.createElement('a');
      link.href = '/The_Story_of_Stuff_Presentation.pptx';
      link.download = 'The_Story_of_Stuff_Presentation.pptx';
      link.click();
      setExportState('done');
      setTimeout(() => setExportState('idle'), 2800);
    }
  };

  const renderSlide = () => {
    switch (currentIdx) {
      case 0:
        return <Slide1Opening onNext={goNext} />;
      case 1:
        return <Slide2Presenter />;
      case 2:
        return <Slide3Question />;
      case 3:
        return <Slide4BigPicture />;
      case 4:
        return <Slide5LinearSystem />;
      case 5:
        return <Slide6Extraction />;
      case 6:
        return <Slide7Production />;
      case 7:
        return <Slide8Distribution />;
      case 8:
        return <Slide9Consumption />;
      case 9:
        return <Slide10PlannedObsolescence />;
      case 10:
        return <Slide11PerceivedObsolescence />;
      case 11:
        return <Slide12Disposal />;
      case 12:
        return <Slide13HiddenCost />;
      case 13:
        return <Slide14SystemBehindLives />;
      case 14:
        return <Slide15Rethink />;
      case 15:
        return <Slide16FinalMessage />;
      case 16:
        return <Slide17ThankYou onRestart={() => goTo(0)} />;
      default:
        return null;
    }
  };

  const slideVariants = {
    enter: (dir) => ({
      opacity: 0,
      scale: dir > 0 ? 1.03 : 0.97,
      x: dir > 0 ? 42 : -42,
    }),
    center: {
      opacity: 1,
      scale: 1,
      x: 0,
    },
    exit: (dir) => ({
      opacity: 0,
      scale: dir > 0 ? 0.97 : 1.03,
      x: dir > 0 ? -42 : 42,
    }),
  };

  return (
    <div
      ref={rootRef}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (delta < -50) goNext();
        else if (delta > 50) goPrev();
        touchStartX.current = null;
      }}
      className="flex h-screen w-screen flex-col overflow-hidden bg-[#030A0F] select-none"
    >
      {/* Top minimal documentary status bar (hidden only if desired; keeps Exit Presentation clear!) */}
      <header className="z-30 flex items-center justify-between gap-3 border-b border-white/10 bg-[#041018]/90 px-4 py-2 backdrop-blur-md sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: activeMeta.accent, boxShadow: `0 0 10px ${activeMeta.accent}` }}
          />
          <span className="whitespace-nowrap font-heading text-sm font-bold tracking-[0.18em] text-[#FAF7F0] sm:text-base">
            THE STORY OF STUFF
          </span>
          <span className="hidden whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2DD4BF] lg:inline-block">
            {activeMeta.chapter}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={handleDownloadPptx}
            title="Download Editable PowerPoint (.pptx)"
            className="flex whitespace-nowrap items-center gap-1.5 rounded-full border border-[#5BB98C]/45 bg-[#1B4D3E]/55 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FAF7F0] transition hover:bg-[#5BB98C] hover:text-[#041018]"
          >
            {exportState === 'done' ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">PPTX Ready</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {exportState === 'generating' ? 'Exporting...' : 'Download PPTX'}
                </span>
              </>
            )}
          </button>

          <button
            onClick={() => setOverviewOpen(true)}
            title="Slide Navigator (G)"
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F5F1E6] transition hover:border-[#2DD4BF]/60 hover:bg-[#2DD4BF]/15"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Overview</span>
          </button>

          <button
            onClick={toggleFullscreen}
            title="Toggle Fullscreen Presentation (F)"
            className="flex items-center gap-1.5 rounded-full border border-[#2DD4BF]/40 bg-[#2DD4BF]/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FAF7F0] transition hover:bg-[#2DD4BF] hover:text-[#041018]"
          >
            {isFullscreen || presentationMode ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Windowed</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Present</span>
              </>
            )}
          </button>

          {(isFullscreen || presentationMode) && (
            <button
              onClick={exitPresentation}
              title="Exit Presentation Mode"
              className="flex items-center gap-1.5 rounded-full border border-[#E05A47]/50 bg-[#E05A47]/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FAF7F0] transition hover:bg-[#E05A47]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          )}
        </div>
      </header>

      {/* Main 16:9 Scaled Stage */}
      <PresentationStage bgClass={activeMeta.bgClass}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeMeta.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </PresentationStage>

      {/* Bottom Controls + Progress Indicator */}
      <footer className="z-30 flex flex-col border-t border-white/10 bg-[#041018]/92 backdrop-blur-md">
        {/* Clickable 17-segment progress track */}
        <div className="flex h-1.5 w-full gap-0.5 bg-white/5 px-1 pt-0.5">
          {SLIDES_META.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goTo(idx)}
              title={`Slide ${idx + 1}: ${slide.title}`}
              className="h-full flex-1 rounded-full transition-all"
              style={{
                backgroundColor:
                  idx <= currentIdx ? activeMeta.accent : 'rgba(255, 255, 255, 0.12)',
                opacity: idx === currentIdx ? 1 : idx < currentIdx ? 0.65 : 0.4,
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 whitespace-nowrap font-heading text-base font-bold tracking-wider text-[#FAF7F0]">
              {String(currentIdx + 1).padStart(2, '0')}{' '}
              <span className="text-white/40">/ {String(totalSlides).padStart(2, '0')}</span>
            </span>
            <span className="hidden truncate text-xs text-[#F5F1E6]/65 md:inline">
              {activeMeta.title} — {activeMeta.subtitle}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="mr-2 hidden whitespace-nowrap text-[11px] text-white/40 xl:inline">
              Keys: ← / → / Space • G Overview • F Fullscreen
            </span>

            <button
              onClick={(e) => {
                e.currentTarget.blur();
                goPrev();
              }}
              disabled={currentIdx === 0}
              aria-label="Previous slide"
              className="flex whitespace-nowrap items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#FAF7F0] transition hover:border-[#2DD4BF] disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>

            <button
              onClick={(e) => {
                e.currentTarget.blur();
                goNext();
              }}
              disabled={currentIdx === totalSlides - 1}
              aria-label="Next slide"
              className="flex whitespace-nowrap items-center gap-1 rounded-full border border-[#2DD4BF]/50 bg-[#2DD4BF]/20 px-4 py-1.5 text-xs font-bold text-[#FAF7F0] transition hover:bg-[#2DD4BF] hover:text-[#041018] disabled:opacity-30 disabled:pointer-events-none"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* Slide Navigator Modal */}
      <OverviewModal
        isOpen={overviewOpen}
        onClose={() => setOverviewOpen(false)}
        currentIndex={currentIdx}
        onSelectSlide={goTo}
      />
    </div>
  );
}
