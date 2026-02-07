import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { BarChart3 } from 'lucide-react';
import { platformStats } from '@/data/mockBonuses';
import { 
  CasinoChipStackIcon, 
  MoneyBagIcon, 
  DiamondIcon, 
  CrownIcon, 
  JackpotIcon, 
  DiceIcon 
} from '@/components/icons/CasinoIcons';

const stats = [
  { 
    icon: CasinoChipStackIcon, 
    value: platformStats.totalBonuses, 
    label: 'Total Bonuses',
    color: 'text-casino-purple',
    suffix: '',
  },
  { 
    icon: MoneyBagIcon, 
    value: platformStats.totalValue, 
    label: 'Total Value',
    color: 'text-casino-gold',
    prefix: '$',
    format: true,
  },
  { 
    icon: DiamondIcon, 
    value: platformStats.averageRating, 
    label: 'Avg Rating',
    color: 'text-casino-gold',
    decimals: 1,
    suffix: '/5',
  },
  { 
    icon: CrownIcon, 
    value: platformStats.newThisWeek, 
    label: 'New This Week',
    color: 'text-casino-green',
  },
  { 
    icon: JackpotIcon, 
    value: platformStats.welcomeBonuses, 
    label: 'Welcome Bonuses',
    color: 'text-casino-purple',
  },
  { 
    icon: DiceIcon, 
    value: platformStats.averageWagering, 
    label: 'Avg Wagering',
    color: 'text-casino-green',
    suffix: 'x',
  },
];

export function LiveStats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const formatValue = (value: number) => {
    if (value >= 1000000) return (value / 1000000).toFixed(1) + 'M';
    if (value >= 1000) return (value / 1000).toFixed(0) + 'K';
    return value.toString();
  };

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-casino-purple/5 via-casino-gold/5 to-casino-green/5" />
      
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
            <BarChart3 className="w-8 h-8 text-accent" />
            Live Platform Statistics
          </h2>
          <p className="text-muted-foreground">
            Updated in real-time from our database
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass-card p-4 text-center group hover:scale-105 transition-transform"
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${stat.color} group-hover:animate-bounce-gentle`} />
                <div className="text-2xl font-bold text-foreground mb-1">
                  {inView && (
                    <>
                      {stat.prefix}
                      <CountUp
                        end={stat.value}
                        duration={2.5}
                        decimals={stat.decimals || 0}
                        formattingFn={stat.format ? formatValue : undefined}
                      />
                      {stat.suffix}
                    </>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
