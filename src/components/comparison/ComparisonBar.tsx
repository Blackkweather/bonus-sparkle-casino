import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, DollarSign, Gift } from 'lucide-react';
import { CasinoBonus } from '@/types/bonus';
import { Button } from '@/components/ui/button';

interface ComparisonBarProps {
  selectedBonuses: CasinoBonus[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onCompare: () => void;
}

export function ComparisonBar({ selectedBonuses, onRemove, onClear, onCompare }: ComparisonBarProps) {
  if (selectedBonuses.length === 0) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-r from-casino-purple to-casino-purple/90 backdrop-blur-xl border-t border-casino-purple/30 shadow-2xl"
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between gap-4">
          {/* Selected bonuses */}
          <div className="flex items-center gap-3 flex-1 overflow-x-auto">
            <div className="flex items-center gap-2 text-white font-semibold whitespace-nowrap">
              <TrendingUp className="w-5 h-5" />
              <span>{selectedBonuses.length} Selected</span>
            </div>

            <div className="flex gap-2">
              <AnimatePresence>
                {selectedBonuses.map((bonus) => (
                  <motion.div
                    key={bonus.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="glass-card px-4 py-2 flex items-center gap-2 text-white whitespace-nowrap"
                  >
                    <span className="text-xl">{bonus.casino_logo}</span>
                    <div className="text-sm">
                      <div className="font-semibold">{bonus.casino_name}</div>
                      <div className="text-xs opacity-80">
                        {bonus.bonus_percentage > 0 ? `${bonus.bonus_percentage}%` : 'FREE'} up to ${bonus.bonus_max_amount}
                      </div>
                    </div>
                    <button
                      onClick={() => onRemove(bonus.id)}
                      className="ml-2 p-1 hover:bg-white/20 rounded-full transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              onClick={onClear}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/20"
            >
              Clear All
            </Button>
            <Button
              onClick={onCompare}
              disabled={selectedBonuses.length < 2}
              className="bg-white text-casino-purple hover:bg-white/90 font-bold px-6"
            >
              Compare {selectedBonuses.length > 1 ? `${selectedBonuses.length} Bonuses` : ''}
            </Button>
          </div>
        </div>

        {/* Quick stats */}
        {selectedBonuses.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-3 pt-3 border-t border-white/20"
          >
            <div className="flex gap-6 text-white text-sm">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                <span className="opacity-80">Total Value:</span>
                <span className="font-bold">
                  ${selectedBonuses.reduce((sum, b) => sum + b.bonus_max_amount, 0).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4" />
                <span className="opacity-80">Free Spins:</span>
                <span className="font-bold">
                  {selectedBonuses.reduce((sum, b) => sum + b.free_spins_count, 0)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span className="opacity-80">Avg Rating:</span>
                <span className="font-bold">
                  {(selectedBonuses.reduce((sum, b) => sum + b.overall_rating, 0) / selectedBonuses.length).toFixed(1)}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
