import { useState, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown, Sparkles, TrendingUp, Star } from 'lucide-react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Input } from '@/components/ui/input';
import { platformStats } from '@/data/mockBonuses';

// Lazy load 3D scene for performance
const CasinoScene = lazy(() => import('@/components/3d/CasinoScene').then(m => ({ default: m.CasinoScene })));

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const formatValue = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
    return `$${value}`;
  };

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animated-gradient opacity-30" />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />

      {/* 3D Scene */}
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-casino-purple border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <CasinoScene />
      </Suspense>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div 
            className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4 text-casino-gold" />
            <span className="text-sm font-medium text-foreground/90">
              #1 Casino Bonus Comparison Platform
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Find Your Best</span>
            <br />
            <span className="text-foreground">Casino Bonus</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Compare over 1,000 casino bonuses, free spins, and promotions. 
            Find the perfect deal with our expert ratings and real player reviews.
          </p>

          {/* Glassmorphic Search Bar */}
          <motion.div 
            className="max-w-xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="glass-card p-2 flex items-center gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search casinos, bonuses, or games..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg placeholder:text-muted-foreground/60"
                />
              </div>
              <button className="glass-button h-12 px-6 text-foreground font-semibold">
                Search
              </button>
            </div>
          </motion.div>

          {/* Live Stats */}
          <motion.div 
            className="flex flex-wrap justify-center gap-6 md:gap-12 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="w-5 h-5 text-casino-green" />
                <span className="text-3xl md:text-4xl font-bold text-foreground">
                  {inView && (
                    <CountUp
                      end={platformStats.totalBonuses}
                      duration={2.5}
                      separator=","
                    />
                  )}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Active Bonuses</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Sparkles className="w-5 h-5 text-casino-gold" />
                <span className="text-3xl md:text-4xl font-bold text-foreground">
                  {inView && (
                    <CountUp
                      end={platformStats.totalValue}
                      duration={2.5}
                      separator=","
                      formattingFn={formatValue}
                    />
                  )}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Total Value</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Star className="w-5 h-5 text-casino-gold fill-casino-gold" />
                <span className="text-3xl md:text-4xl font-bold text-foreground">
                  {inView && (
                    <CountUp
                      end={platformStats.averageRating}
                      duration={2}
                      decimals={1}
                    />
                  )}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Avg Rating</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
