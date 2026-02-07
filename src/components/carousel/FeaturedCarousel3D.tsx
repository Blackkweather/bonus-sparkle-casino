'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CasinoBonus } from '@/types/bonus';
import { BonusCard3D } from '@/components/cards/BonusCard3D';
import { cn } from '@/lib/utils';

interface FeaturedCarousel3DProps {
  bonuses: CasinoBonus[];
  title?: string;
  subtitle?: string;
}

export function FeaturedCarousel3D({
  bonuses,
  title = 'Top picks this week',
  subtitle = 'Hand-picked offers · Click to compare and claim',
}: FeaturedCarousel3DProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    loop: true,
    skipSnaps: false,
    containScroll: 'trimSnaps',
    dragFree: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const featuredBonuses = bonuses.filter((b) => b.featured || b.is_hot).slice(0, 6);
  if (featuredBonuses.length === 0) return null;

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const onScroll = useCallback(() => {
    if (!emblaApi) return;
    const progress = emblaApi.scrollProgress();
    setScrollProgress(progress);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    onScroll();
    emblaApi.on('select', onSelect).on('scroll', onScroll);
    return () => {
      emblaApi.off('select', onSelect).off('scroll', onScroll);
    };
  }, [emblaApi, onSelect, onScroll]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-volt-ambient opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 font-display flex items-center gap-3">
              <Trophy className="w-8 h-8 md:w-10 md:h-10 text-lightning-gold shrink-0" />
              {title}
            </h2>
            <p className="text-gray-400">{subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full border-white/20 text-white hover:bg-white/10 hover:border-electric-purple/50"
              onClick={scrollPrev}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full border-white/20 text-white hover:bg-white/10 hover:border-electric-purple/50"
              onClick={scrollNext}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        <div className="overflow-hidden px-1" ref={emblaRef}>
          <div
            className="flex touch-pan-y gap-6 md:gap-8"
            style={{
              paddingLeft: 'calc(50vw - min(340px, 42vw) / 2 - 8px)',
              paddingRight: 'calc(50vw - min(340px, 42vw) / 2 - 8px)',
            }}
          >
            {featuredBonuses.map((bonus, index) => {
              const distance = index - selectedIndex;
              const isCenter = distance === 0;
              const scale = isCenter ? 1.04 : 0.9;
              const opacity = isCenter ? 1 : (Math.abs(distance) === 1 ? 0.78 : 0.45);
              return (
                <motion.div
                  key={bonus.id}
                  className={cn(
                    'flex-[0_0_min(340px,88vw)] md:flex-[0_0_min(340px,42vw)] min-w-0 shrink-0',
                    'flex justify-center items-stretch'
                  )}
                  style={{ perspective: '1400px' }}
                >
                  <motion.div
                    className="w-full max-w-[320px] md:max-w-[340px] mx-auto origin-center flex flex-col"
                    style={{
                      transform: `scale(${scale})`,
                      transformOrigin: 'center center',
                      zIndex: isCenter ? 20 : 10 - Math.abs(distance),
                      opacity,
                      filter: isCenter ? 'none' : 'brightness(0.82)',
                      pointerEvents: isCenter ? 'auto' : 'none',
                    }}
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                  >
                    <BonusCard3D bonus={bonus} />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {featuredBonuses.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              className={cn(
                'w-2.5 h-2.5 rounded-full transition-all duration-300',
                idx === selectedIndex
                  ? 'bg-gradient-to-r from-electric-purple to-lightning-gold w-8'
                  : 'bg-white/30 hover:bg-white/50'
              )}
              onClick={() => emblaApi?.scrollTo(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
