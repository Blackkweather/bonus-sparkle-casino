import { motion } from 'framer-motion';
import { BonusCard } from './BonusCard';
import { CasinoBonus } from '@/types/bonus';

interface BonusGridProps {
  bonuses: CasinoBonus[];
  isLoading?: boolean;
}

export function BonusGrid({ bonuses, isLoading }: BonusGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-[380px] rounded-xl bg-card border border-border animate-pulse"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-secondary" />
                <div className="space-y-2">
                  <div className="h-4 w-24 bg-secondary rounded" />
                  <div className="h-3 w-16 bg-secondary rounded" />
                </div>
              </div>
              <div className="h-20 bg-secondary rounded" />
              <div className="h-8 bg-secondary rounded" />
              <div className="h-12 bg-secondary rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (bonuses.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <p className="font-semibold text-foreground mb-1">No bonuses found</p>
        <p className="text-sm text-muted-foreground">Adjust filters to see more results.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {bonuses.map((bonus, index) => (
        <motion.div
          key={bonus.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <BonusCard bonus={bonus} />
        </motion.div>
      ))}
    </div>
  );
}
