import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CasinoBonus } from '@/types/bonus';
import { BonusBadge, getBonusBadges } from '@/components/badges/BonusBadge';
import { cn } from '@/lib/utils';

interface FeaturedCarouselProps {
  bonuses: CasinoBonus[];
}

export function FeaturedCarousel({ bonuses }: FeaturedCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const featuredBonuses = bonuses.filter(b => b.featured || b.is_hot).slice(0, 5);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (featuredBonuses.length === 0) return null;

  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
              <Trophy className="w-8 h-8 text-accent" />
              Featured Bonuses
            </h2>
            <p className="text-muted-foreground">
              Hand-picked top offers from our experts
            </p>
          </div>
          
          <div className="hidden md:flex items-center gap-2">
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => scroll('left')}
              className="border-border"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => scroll('right')}
              className="border-border"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {featuredBonuses.map((bonus, index) => {
            const badges = getBonusBadges(bonus);
            
            return (
              <motion.div
                key={bonus.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={cn(
                  "flex-shrink-0 w-[350px] snap-center",
                  "glass-card p-6 relative overflow-hidden",
                  "shimmer-border"
                )}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-casino-purple/10 via-transparent to-casino-gold/10" />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center text-3xl">
                        {bonus.casino_logo}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">
                          {bonus.casino_name}
                        </h3>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={cn(
                                "w-4 h-4",
                                i < Math.floor(bonus.overall_rating) 
                                  ? "text-casino-gold fill-casino-gold" 
                                  : "text-muted-foreground"
                              )} 
                            />
                          ))}
                          <span className="text-sm text-muted-foreground ml-1">
                            {bonus.overall_rating}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      {badges.slice(0, 2).map((badge) => (
                        <BonusBadge key={badge} type={badge} />
                      ))}
                    </div>
                  </div>

                  {/* Bonus Display */}
                  <div className="text-center py-6">
                    <p className="text-4xl font-bold gradient-text mb-2">
                      {bonus.bonus_percentage > 0 ? `${bonus.bonus_percentage}%` : 'FREE'}
                    </p>
                    {bonus.bonus_max_amount > 0 && (
                      <p className="text-xl font-semibold text-foreground">
                        UP TO ${bonus.bonus_max_amount.toLocaleString()}
                      </p>
                    )}
                    {bonus.free_spins_count > 0 && (
                      <p className="text-casino-gold mt-2">
                        + {bonus.free_spins_count} Free Spins
                      </p>
                    )}
                  </div>

                  {/* Quick Stats */}
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-muted-foreground">
                      Min: <span className="text-foreground">${bonus.min_deposit}</span>
                    </span>
                    <span className="text-muted-foreground">
                      Wager: <span className={cn(
                        "font-medium",
                        bonus.wagering_requirement <= 30 ? "text-casino-green" : "text-casino-gold"
                      )}>
                        {bonus.wagering_requirement}x
                      </span>
                    </span>
                  </div>

                  {/* CTA */}
                  <Button className="w-full glass-button text-foreground font-semibold">
                    Claim Bonus
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
