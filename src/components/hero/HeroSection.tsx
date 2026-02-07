import { lazy, Suspense, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Shield, Eye, FileCheck, ChevronDown } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const HeroScene = lazy(() =>
  import('@/components/3d/HeroScene').then((m) => ({ default: m.HeroScene }))
);

const trustPoints = [
  { icon: Shield, text: 'Verified' },
  { icon: Eye, text: 'Transparent terms' },
  { icon: FileCheck, text: 'No hidden fees' },
];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: inViewRef } = useInView({ triggerOnce: true, threshold: 0.1 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[85vh] overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--accent)/0.12),transparent)]" />
      </div>

      <Suspense
        fallback={
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <HeroScene />
      </Suspense>

      <motion.div
        ref={inViewRef}
        className="relative z-10 container mx-auto px-4 text-center pt-24 pb-20"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-muted-foreground">
            {trustPoints.map(({ icon: Icon, text }) => (
              <span key={text} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-accent" />
                {text}
              </span>
            ))}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5 max-w-3xl mx-auto">
            <span className="text-foreground">Compare the best </span>
            <span className="gradient-text">casino bonuses</span>
            <span className="text-foreground"> in one place</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
            Verified offers, clear wagering, no bias. Find your next bonus in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#bonus-grid"
              className="glass-button px-8 py-3 text-base flex items-center gap-2"
            >
              Compare Bonuses
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/how-it-works"
              className="text-muted-foreground hover:text-foreground text-sm font-medium flex items-center gap-1.5 transition-colors"
            >
              How it works
              <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
            </Link>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            1,247+ bonuses updated every 2 hours
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <button
          type="button"
          onClick={() => document.getElementById('bonus-grid')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="text-xs font-medium uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </motion.div>
    </section>
  );
}
