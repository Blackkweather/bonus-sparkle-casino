'use client';

import { useRef, useState, Suspense, lazy, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { CircleDot, Trophy, Circle, Dices } from 'lucide-react';
import { GlassmorphicSearchBar } from './GlassmorphicSearchBar';

const MorphingScene = lazy(() => import('./MorphingScene').then((m) => ({ default: m.MorphingScene })));

const STAGE_TEXTS = [
  { title: 'Sports Betting', subtitle: 'Best odds & welcome offers', Icon: CircleDot },
  { title: 'Basketball & NBA', subtitle: 'Score bigger bonuses', Icon: Trophy },
  { title: 'Tennis & More', subtitle: 'Every sport covered', Icon: Circle },
  { title: 'Compare & Claim', subtitle: 'Verified offers · Updated daily', Icon: Dices },
];

export function HeroWithMorphing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const [stageIndex, setStageIndex] = useState(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.5,
  });

  const morphStage = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, 1, 2, 3, 3]
  );

  useMotionValueEvent(morphStage, 'change', (v) => setStageIndex(v));

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = canvasWrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseRef.current.x += (x - mouseRef.current.x) * 0.1;
    mouseRef.current.y += (y - mouseRef.current.y) * 0.1;
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: 0, y: 0 };
  }, []);

  const currentStageIndex = Math.min(Math.round(stageIndex), 3);
  const currentText = STAGE_TEXTS[currentStageIndex];

  return (
    <div
      ref={containerRef}
      className="relative h-[500vh] bg-dark-bg"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.2) 0%, transparent 50%), linear-gradient(180deg, #0a0a0a 0%, #0f172a 100%)',
          }}
        />

        <div
          ref={canvasWrapperRef}
          className="absolute inset-0"
        >
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center bg-dark-bg">
                <div className="w-16 h-16 border-2 border-electric-purple border-t-transparent rounded-full animate-spin" />
              </div>
            }
          >
            <MorphingScene morphStage={stageIndex} mouseRef={mouseRef} />
          </Suspense>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center flex-1 w-full px-4 pt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStageIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="text-center pointer-events-none"
            >
              <motion.div
                className="flex justify-center mb-3"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <currentText.Icon className="w-14 h-14 md:w-16 md:h-16 text-lightning-gold" aria-hidden />
              </motion.div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight mb-2 text-white drop-shadow-md">
                {currentText.title}
              </h1>
              <p className="text-base md:text-lg text-gray-400 max-w-md mx-auto">
                {currentText.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 w-full max-w-2xl px-4 pb-16 sm:pb-20 space-y-4">
          <GlassmorphicSearchBar />
          <motion.a
            href="#bonus-grid"
            className="block w-full max-w-md mx-auto py-4 px-6 rounded-2xl font-bold text-center text-dark-bg bg-gradient-to-r from-electric-purple via-lightning-gold to-electric-purple shadow-lg shadow-lightning-gold/25 hover:shadow-lightning-gold/40 transition-shadow duration-300 hover:opacity-95"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('bonus-grid')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            See top bonuses →
          </motion.a>
          <p className="text-center text-xs text-gray-500">Verified offers · Updated daily · One click to claim</p>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center gap-1"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-xs uppercase tracking-widest text-gray-500">Explore offers below</span>
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>

        <div className="absolute top-0 left-0 w-full h-1 bg-white/10 z-20">
          <motion.div
            className="h-full bg-gradient-to-r from-electric-purple to-lightning-gold"
            style={{
              scaleX: smoothProgress,
              transformOrigin: 'left',
            }}
          />
        </div>
      </div>
    </div>
  );
}
