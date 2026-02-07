import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Calculator, CheckCircle, Gift, Star, Zap } from 'lucide-react';
import { mockBonuses } from '@/data/mockBonuses';
import { CasinoLogoIcon } from '@/components/icons/CasinoLogoIcon';
import { WageringCalculator } from '@/components/calculator/WageringCalculator';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function BonusDetail() {
  const { id } = useParams<{ id: string }>();
  const bonus = id ? mockBonuses.find((b) => b.id === id) : null;

  if (!bonus) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold text-white mb-2">Bonus not found</h1>
        <Link to="/#bonus-grid" className="text-electric-purple hover:underline">
          Back to all bonuses
        </Link>
      </div>
    );
  }

  const wageringColor =
    bonus.wagering_requirement <= 30
      ? 'text-jackpot-green'
      : bonus.wagering_requirement <= 40
        ? 'text-lightning-gold'
        : 'text-vip-red';

  return (
    <div className="bg-dark-bg min-h-screen">
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <Link
            to="/#bonus-grid"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Compare all bonuses
          </Link>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="rounded-2xl border border-white/10 bg-slate-800/95 shadow-xl shadow-black/30 overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-slate-700/80 border border-white/10 flex items-center justify-center shrink-0">
                  <CasinoLogoIcon iconId={bonus.casino_logo} className="w-8 h-8 text-amber-400" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white font-display tracking-tight">
                    {bonus.casino_name}
                  </h1>
                  <p className="text-lg text-gray-300 mt-0.5">{bonus.bonus_title}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <span className="inline-flex items-center gap-1.5 text-sm text-gray-400">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <strong className="text-white">{bonus.overall_rating}</strong> rating
                    </span>
                    {bonus.exclusive && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-400 text-xs font-medium border border-amber-500/30">
                        <Zap className="w-3 h-3" />
                        EXCLUSIVE
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:items-end gap-3">
                <a
                  href={bonus.casino_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-slate-900 bg-gradient-to-r from-lightning-gold to-amber-400 hover:opacity-95 transition-opacity shadow-lg shadow-amber-500/20"
                >
                  Claim this offer
                  <ExternalLink className="w-4 h-4" />
                </a>
                <p className="text-xs text-gray-500 text-center sm:text-right">Opens casino in new tab</p>
              </div>
            </div>

            {/* Key numbers */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/10">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Bonus</p>
                <p className="text-xl font-bold text-white">{bonus.bonus_percentage}% up to ${bonus.bonus_max_amount.toLocaleString()}</p>
              </div>
              {bonus.free_spins_count > 0 && (
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-neon-cyan" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Free spins</p>
                    <p className="text-lg font-bold text-white">{bonus.free_spins_count} on {bonus.free_spins_game || 'selected slots'}</p>
                  </div>
                </div>
              )}
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Min deposit</p>
                <p className="text-lg font-bold text-white">${bonus.min_deposit}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Wagering</p>
                <p className={cn('text-lg font-bold', wageringColor)}>{bonus.wagering_requirement}x</p>
              </div>
            </div>
          </div>

          {/* Terms summary */}
          <div className="p-6 md:p-8 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-jackpot-green" />
              What’s included
            </h2>
            <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
              <li>{bonus.bonus_percentage}% match up to ${bonus.bonus_max_amount.toLocaleString()}</li>
              {bonus.free_spins_count > 0 && (
                <li>{bonus.free_spins_count} spins on {bonus.free_spins_game || 'selected slots'}</li>
              )}
              {bonus.exclusive && <li>+20% exclusive boost via our link</li>}
            </ul>
            <h2 className="text-lg font-semibold text-white mt-6 mb-3 flex items-center gap-2">
              Requirements
            </h2>
            <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
              <li>{bonus.wagering_requirement}x wagering (bonus + deposit)</li>
              <li>Max bet ${bonus.max_bet}/spin</li>
              <li>{bonus.game_restrictions}</li>
              <li>{bonus.time_limit_days} day expiry</li>
            </ul>
          </div>

          {/* Calculator */}
          <div className="p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-lightning-gold" />
              Wagering calculator
            </h2>
            <WageringCalculator
              bonusPercentage={bonus.bonus_percentage || 100}
              maxBonusAmount={bonus.bonus_max_amount}
              wageringRequirement={bonus.wagering_requirement}
              minDeposit={bonus.min_deposit}
              maxBet={bonus.max_bet}
              timeLimitDays={bonus.time_limit_days}
              className="bg-slate-900/80 border border-white/10"
            />
          </div>
        </motion.article>
      </div>
    </div>
  );
}
