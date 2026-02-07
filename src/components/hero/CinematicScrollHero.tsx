'use client';

import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CinematicScrollHero.css';

gsap.registerPlugin(ScrollTrigger);

const SCROLL_HEIGHT_VH = 400;
const SCRUB = 2;
const EASE = 'sine.out';

const IMG_4K = 'w=3840&q=90';
const DEFAULT_IMAGE =
  `https://images.unsplash.com/photo-1511512578047-dfb367046420?${IMG_4K}`;

/* SVG data URL for masking image to letter "N" (white N on transparent = visible area) */
const N_MASK_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100">' +
      '<text x="30" y="88" font-family="Bebas Neue, Arial Black, sans-serif" font-size="85" fill="white" text-anchor="middle">N</text>' +
      '</svg>'
  );

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function CinematicScrollHero({
  backgroundImage = DEFAULT_IMAGE,
  backgroundColor = '#0a0a0a',
}: {
  backgroundImage?: string;
  backgroundColor?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const zoomWrapRef = useRef<HTMLDivElement>(null);
  const letterNRef = useRef<HTMLSpanElement>(null);
  const smoothRef = useRef(0);

  const setVar = useCallback((name: string, value: string | number) => {
    stickyRef.current?.style.setProperty(name, String(value));
  }, []);

  /* Measure N center for perfect zoom origin */
  useEffect(() => {
    const wrap = zoomWrapRef.current;
    const letterN = letterNRef.current;
    if (!wrap || !letterN) return;

    const updateOrigin = () => {
      const wr = wrap.getBoundingClientRect();
      const nr = letterN.getBoundingClientRect();
      const centerX = ((nr.left - wr.left) + nr.width / 2) / wr.width * 100;
      const centerY = ((nr.top - wr.top) + nr.height / 2) / wr.height * 100;
      wrap.style.transformOrigin = `${centerX}% ${centerY}%`;
    };

    updateOrigin();
    const ro = new ResizeObserver(updateOrigin);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !stickyRef.current) return;

    const setVars = (progress: number) => {
      /* Frame 1 gets more scroll: 0–0.45 = zoom into N + image split (the hero moment) */
      const t1 = Math.max(0, Math.min(1, progress / 0.45));
      const e1 = gsap.parseEase(EASE)(t1);

      /* Stronger zoom: keep zooming into N until it fills the view (1 → 5.5x) */
      setVar('--hero-zoom', 1 + 4.5 * e1);
      setVar('--hero-image-split', e1);

      /* Transition: image “emerges from N” (expanding circle), then BONUS frame fades */
      const revealT = smoothStep(0.40, 0.58, progress);
      const frame1Out = 1 - smoothStep(0.46, 0.58, progress);
      setVar('--hero-reveal', revealT);
      setVar('--hero-frame1-opacity', frame1Out);
      setVar('--hero-full-image-opacity', progress >= 0.38 ? 1 : 0);

      /* Frame 2: 0.45–0.72 – POWERFUL split */
      const t2 = Math.max(0, Math.min(1, (progress - 0.45) / 0.27));
      const e2 = gsap.parseEase(EASE)(t2);
      setVar('--hero-powerful-split', e2);
      setVar('--hero-powerful-opacity', progress >= 0.45 && progress < 0.72 ? 1 : 0);

      /* Frame 3: 0.72–1 – POWERFUL + COMPARATOR slide to center */
      const t3 = Math.max(0, Math.min(1, (progress - 0.72) / 0.28));
      const e3 = gsap.parseEase(EASE)(t3);
      setVar('--hero-comparator-opacity', progress >= 0.72 ? 1 : 0);
      setVar('--hero-powerful-slide', e3);
      setVar('--hero-comparator-slide', e3);
      setVar('--hero-slide-offset', 1.35);
    };

    const onUpdate = (self: { progress: number }) => {
      const target = self.progress;
      requestAnimationFrame(() => {
        smoothRef.current += (target - smoothRef.current) * 0.12;
        setVars(smoothRef.current);
      });
    };

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      onUpdate,
      scrub: SCRUB,
    });

    setVar('--hero-zoom', 1);
    setVar('--hero-image-split', 0);
    setVar('--hero-frame1-opacity', 1);
    setVar('--hero-full-image-opacity', 0);
    setVar('--hero-powerful-split', 0);
    setVar('--hero-powerful-opacity', 0);
    setVar('--hero-comparator-opacity', 0);
    setVar('--hero-powerful-slide', 0);
    setVar('--hero-comparator-slide', 0);
    setVar('--hero-slide-offset', 1.35);
    setVar('--hero-reveal', 0);
    smoothRef.current = 0;

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [setVar]);

  return (
    <section
      ref={sectionRef}
      className="cinematic-split-hero"
      style={
        {
          '--cinematic-bg': backgroundColor,
        } as React.CSSProperties
      }
      aria-label="Hero: scroll to explore"
    >
      <div
        className="cinematic-split-hero__track"
        style={{ height: `${SCROLL_HEIGHT_VH}vh` }}
      >
        <div ref={stickyRef} className="cinematic-split-hero__sticky">
          <div className="cinematic-split-hero__bg" aria-hidden />

          {/* Full image: emerges from N with expanding circle (smooth transition from frame 1) */}
          <div
            className="cinematic-split-hero__frame cinematic-split-hero__frame--full-image"
            style={{ opacity: 'var(--hero-full-image-opacity, 0)' }}
            aria-hidden
          >
            <div
              className="cinematic-split-hero__full-image cinematic-split-hero__full-image--reveal"
              style={{ backgroundImage: `url(${backgroundImage})` }}
            />
          </div>

          {/* Frame 1: BONUS text, zoom into N, image reveals inside N */}
          <div
            className="cinematic-split-hero__frame cinematic-split-hero__frame--bonus"
            style={{ opacity: 'var(--hero-frame1-opacity, 1)' }}
          >
            <div
              ref={zoomWrapRef}
              className="cinematic-split-hero__zoom-wrap"
              style={{ transform: `scale(var(--hero-zoom, 1))` }}
            >
              <div className="cinematic-split-hero__bonus-word" aria-hidden>
                <span className="cinematic-split-hero__letter">B</span>
                <span className="cinematic-split-hero__letter">O</span>
                <span
                  ref={letterNRef}
                  className="cinematic-split-hero__letter cinematic-split-hero__letter--n"
                  style={{ ['--n-mask' as string]: `url(${N_MASK_SVG})` }}
                >
                  <span className="cinematic-split-hero__n-size-helper" aria-hidden>N</span>
                  <span
                    className="cinematic-split-hero__n-half cinematic-split-hero__n-half--top"
                    style={{
                      backgroundImage: `url(${backgroundImage})`,
                      transform: `translateY(calc((1 - var(--hero-image-split, 0)) * -100%))`,
                    }}
                  />
                  <span
                    className="cinematic-split-hero__n-half cinematic-split-hero__n-half--bottom"
                    style={{
                      backgroundImage: `url(${backgroundImage})`,
                      transform: `translateY(calc((1 - var(--hero-image-split, 0)) * 100%))`,
                    }}
                  />
                </span>
                <span className="cinematic-split-hero__letter">U</span>
                <span className="cinematic-split-hero__letter">S</span>
              </div>
            </div>
          </div>

          {/* Frame 2: POWERFUL (single instance) with split reveal */}
          <div
            className="cinematic-split-hero__frame cinematic-split-hero__frame--powerful"
            style={{ opacity: 'var(--hero-powerful-opacity, 0)' }}
          >
            <div className="cinematic-split-hero__split-text cinematic-split-hero__split-text--powerful" aria-hidden>
              <div
                className="cinematic-split-hero__text-half cinematic-split-hero__text-half--top"
                style={{
                  transform: `translateY(calc((1 - var(--hero-powerful-split, 0)) * -100%))`,
                }}
              >
                POWERFUL
              </div>
              <div
                className="cinematic-split-hero__text-half cinematic-split-hero__text-half--bottom"
                style={{
                  transform: `translateY(calc((1 - var(--hero-powerful-split, 0)) * 100%))`,
                }}
              >
                POWERFUL
              </div>
            </div>
          </div>

          {/* Frame 3: POWERFUL slides down, COMPARATOR slides up; meet in center */}
          <div
            className="cinematic-split-hero__frame cinematic-split-hero__frame--comparator"
            style={{ opacity: 'var(--hero-comparator-opacity, 0)' }}
          >
            <div className="cinematic-split-hero__two-text-reveal" aria-hidden>
              <div
                className="cinematic-split-hero__slide-line cinematic-split-hero__slide-line--powerful"
                style={{
                  transform: `translateY(calc(var(--hero-slide-offset, 1) * -100% + var(--hero-powerful-slide, 0) * var(--hero-slide-offset, 1) * 100%))`,
                }}
              >
                POWERFUL
              </div>
              <div
                className="cinematic-split-hero__slide-line cinematic-split-hero__slide-line--comparator"
                style={{
                  transform: `translateY(calc(var(--hero-slide-offset, 1) * 100% - var(--hero-comparator-slide, 0) * var(--hero-slide-offset, 1) * 100%))`,
                }}
              >
                COMPARATOR
              </div>
            </div>
          </div>

          <a
            href="#bonus-grid"
            className="cinematic-split-hero__cta"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('bonus-grid')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            See top bonuses
          </a>
        </div>
      </div>
    </section>
  );
}
