import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight, Shield, Eye, FileCheck, ChevronDown } from 'lucide-react';

const trustPoints = [
  { icon: Shield, text: 'Verified' },
  { icon: Eye, text: 'Transparent terms' },
  { icon: FileCheck, text: 'No hidden fees' },
];

// Volt-style: content fades, slides up, and scales in as section enters (scrub with scroll)
function usePanelProgress(panelRef: React.RefObject<HTMLDivElement | null>) {
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ['start end', 'center center'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.96, 1]);
  return { opacity, y, scale };
}

function IntroPanel({
  children,
  panelRef,
  id,
  withHeroImage,
  heroImage,
}: {
  children: React.ReactNode;
  panelRef: React.RefObject<HTMLDivElement | null>;
  id?: string;
  withHeroImage?: boolean;
  heroImage?: string;
}) {
  const useImage = withHeroImage || heroImage;
  const defaultHero = "https://images.unsplash.com/photo-1596838132733-646639a2e261?w=1920&q=80";
  const src = heroImage || defaultHero;
  return (
    <section
      ref={panelRef}
      id={id}
      className={`intro-panel relative w-full flex flex-col items-center justify-center px-4 py-20 min-h-[100vh] ${useImage ? 'overflow-hidden' : ''}`}
    >
      {useImage && (
        <>
          <img
            src={src}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/92 via-background/75 to-background" aria-hidden />
        </>
      )}
      <div className={useImage ? 'relative z-10' : undefined}>
        {children}
      </div>
    </section>
  );
}

export function IntroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const panel1Ref = useRef<HTMLDivElement>(null);
  const panel2Ref = useRef<HTMLDivElement>(null);
  const panel3Ref = useRef<HTMLDivElement>(null);
  const panel4Ref = useRef<HTMLDivElement>(null);
  const panel5Ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div ref={containerRef} className="relative bg-background">
      {/* Subtle top gradient – fades as you scroll */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-accent/[0.08] via-transparent to-transparent"
        style={{ opacity: backgroundOpacity }}
      />

      <IntroPanel panelRef={panel1Ref} id="intro-1" withHeroImage>
        <Panel1 panelRef={panel1Ref} containerRef={containerRef} />
      </IntroPanel>
      <IntroPanel panelRef={panel2Ref} heroImage="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&q=80">
        <Panel2 panelRef={panel2Ref} />
      </IntroPanel>
      <IntroPanel panelRef={panel3Ref}>
        <Panel3 panelRef={panel3Ref} />
      </IntroPanel>
      <IntroPanel panelRef={panel4Ref}>
        <Panel4 panelRef={panel4Ref} />
      </IntroPanel>
      <IntroPanel panelRef={panel5Ref} id="intro-cta">
        <Panel5 panelRef={panel5Ref} />
      </IntroPanel>
    </div>
  );
}

// O letter = circular window; scene inside zooms with scroll (same as whole word)
function OLetter({ innerZoom }: { innerZoom: MotionValue<number> }) {
  return (
    <span
      className="inline-block relative align-middle shrink-0 rounded-full overflow-hidden"
      style={{ width: '0.58em', height: '0.58em', marginLeft: '0.03em', marginRight: '0.03em', verticalAlign: 'middle' }}
    >
      <motion.span
        className="absolute inset-[-50%] w-[200%] h-[200%] left-1/2 top-1/2 origin-center"
        style={{
          x: '-50%',
          y: '-50%',
          scale: innerZoom,
          background: `
            radial-gradient(ellipse 70% 70% at 50% 40%, hsl(var(--accent) / 0.6), transparent 70%),
            linear-gradient(180deg, hsl(var(--card)) 0%, hsl(var(--background)) 100%)
          `,
        }}
      />
      <span
        className="absolute inset-0 rounded-full border-[0.07em] border-white bg-transparent pointer-events-none"
        aria-hidden
      />
    </span>
  );
}

function Panel1({
  panelRef,
  containerRef,
}: {
  panelRef: React.RefObject<HTMLDivElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  // Drive zoom by container scroll: first 20% of intro scroll = first panel (5 panels × 100vh)
  const { scrollYProgress: containerProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  // 0→1 as user scrolls through the first panel
  const panel1Progress = useTransform(containerProgress, [0, 0.2], [0, 1]);
  // Whole word zooms: 0.5 -> 1 as you scroll through the first panel
  const wordScale = useTransform(panel1Progress, [0, 0.6], [0.5, 1]);
  // Scene inside the O zooms at the same time
  const innerZoom = useTransform(panel1Progress, [0, 0.6], [1, 1.8]);
  const opacity = useTransform(panel1Progress, [0, 0.08], [1, 1]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
      <motion.div className="text-center origin-center" style={{ opacity }}>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-6">
          Compare & claim
        </p>
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter text-foreground inline-block will-change-transform"
          style={{ scale: wordScale }}
        >
          <span className="inline-flex items-baseline justify-center">
            <span>B</span>
            <OLetter innerZoom={innerZoom} />
            <span>NUS</span>
          </span>
          <span className="block gradient-text mt-0.5">HUNT</span>
        </motion.h1>
        <p className="mt-6 text-muted-foreground text-lg max-w-md mx-auto">
          Best casino bonuses in one place. Verified. No hidden terms.
        </p>
        <div className="mt-12 flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs font-medium uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </motion.div>
    </div>
  );
}

function Panel2({ panelRef }: { panelRef: React.RefObject<HTMLDivElement | null> }) {
  const { opacity, y, scale } = usePanelProgress(panelRef);
  return (
    <motion.div className="text-center max-w-3xl mx-auto" style={{ opacity, y, scale }}>
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
        The best casino bonuses,
        <br />
        <span className="gradient-text">in one place</span>
      </h2>
      <p className="mt-6 text-lg text-muted-foreground">
        No bias. No hidden terms. Just verified offers and clear wagering so you can choose with confidence.
      </p>
    </motion.div>
  );
}

function Panel3({ panelRef }: { panelRef: React.RefObject<HTMLDivElement | null> }) {
  const { opacity, y, scale } = usePanelProgress(panelRef);
  return (
    <motion.div className="text-center" style={{ opacity, y, scale }}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-10">
        What we stand for
      </p>
      <div className="flex flex-wrap justify-center gap-10 sm:gap-16">
        {trustPoints.map(({ icon: Icon, text }) => (
          <div key={text} className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center">
              <Icon className="w-7 h-7 text-accent" />
            </div>
            <span className="text-sm font-semibold text-foreground">{text}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function Panel4({ panelRef }: { panelRef: React.RefObject<HTMLDivElement | null> }) {
  const { opacity, y, scale } = usePanelProgress(panelRef);
  const stats = [
    { value: '1,247+', label: 'Active bonuses' },
    { value: '2h', label: 'Update frequency' },
    { value: '100%', label: 'Verified offers' },
  ];
  return (
    <motion.div className="text-center w-full max-w-4xl mx-auto" style={{ opacity, y, scale }}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-12">
        By the numbers
      </p>
      <div className="grid grid-cols-3 gap-8 md:gap-12">
        {stats.map(({ value, label }) => (
          <div key={label}>
            <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground gradient-text">
              {value}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function Panel5({ panelRef }: { panelRef: React.RefObject<HTMLDivElement | null> }) {
  const { opacity, y, scale } = usePanelProgress(panelRef);
  return (
    <motion.div className="text-center" style={{ opacity, y, scale }}>
      <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
        Ready to compare?
      </h2>
      <p className="text-muted-foreground mb-8">
        See all offers and filter by bonus type, wagering, and more.
      </p>
      <a
        href="#bonus-grid"
        className="glass-button px-10 py-4 text-lg inline-flex items-center gap-3 group"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('bonus-grid')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        See all bonuses
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </a>
      <p className="mt-8 text-xs text-muted-foreground">
        Updated every 2 hours · No sign-up required to compare
      </p>
    </motion.div>
  );
}
