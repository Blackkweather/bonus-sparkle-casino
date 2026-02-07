import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  Gift,
  Percent,
  Clock,
  DollarSign,
  ExternalLink,
  Info,
  Calculator,
} from 'lucide-react';
import { CasinoBonus } from '@/types/bonus';
import { BonusBadge, getBonusBadges } from '@/components/badges/BonusBadge';
import { CasinoLogoIcon } from '@/components/icons/CasinoLogoIcon';
import { WageringCalculator } from '@/components/calculator/WageringCalculator';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface BonusCardProps {
  bonus: CasinoBonus;
  className?: string;
}

export function BonusCard({ bonus, className }: BonusCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const badges = getBonusBadges(bonus);

  const wageringColor =
    bonus.wagering_requirement <= 30
      ? 'text-casino-green'
      : bonus.wagering_requirement <= 40
        ? 'text-casino-gold'
        : 'text-casino-red';

  const valueScore = (() => {
    let s = 0;
    const bonusValue = bonus.bonus_max_amount * (bonus.bonus_percentage / 100);
    s += Math.min((bonusValue / 1000) * 10, 40);
    if (bonus.wagering_requirement <= 20) s += 30;
    else if (bonus.wagering_requirement <= 30) s += 20;
    else if (bonus.wagering_requirement <= 40) s += 10;
    s += (bonus.overall_rating / 5) * 20;
    s += Math.min((bonus.free_spins_count / 100) * 10, 10);
    return Math.round(s);
  })();
  const isHotDeal = valueScore >= 75;
  const isGoodDeal = valueScore >= 60;
  const claimUrl = bonus.casino_url;

  return (
    <>
      <div className={cn('perspective-container w-full min-h-[380px]', className)}>
        <motion.div
          className="relative w-full h-[380px] preserve-3d rounded-xl"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
        >
          {/* Front */}
          <div
            className={cn(
              'absolute inset-0 rounded-xl backface-hidden glass-card p-5 flex flex-col overflow-hidden',
              bonus.featured && 'shimmer-border',
              isHotDeal && 'ring-1 ring-casino-red/50'
            )}
          >
            {isHotDeal && (
              <div className="absolute top-0 right-0 bg-casino-red text-white text-[10px] font-semibold px-2 py-0.5 rounded-bl-md">
                Hot
              </div>
            )}

            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0 text-accent">
                  <CasinoLogoIcon iconId={bonus.casino_logo} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-foreground truncate">
                    {bonus.casino_name}
                  </h3>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'w-3 h-3 shrink-0',
                          i < Math.floor(bonus.overall_rating)
                            ? 'text-accent fill-accent'
                            : 'text-muted-foreground'
                        )}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground">{bonus.overall_rating}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 justify-end shrink-0">
                {badges.slice(0, 2).map((badge) => (
                  <BonusBadge key={badge} type={badge} />
                ))}
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center text-center py-2">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Percent className="w-5 h-5 text-muted-foreground" />
                <span className="text-2xl font-bold text-foreground">
                  {bonus.bonus_percentage > 0 ? `${bonus.bonus_percentage}%` : 'FREE'}
                </span>
              </div>
              {bonus.bonus_max_amount > 0 && (
                <p className="text-lg font-semibold text-foreground">
                  up to ${bonus.bonus_max_amount.toLocaleString()}
                </p>
              )}
              {bonus.free_spins_count > 0 && (
                <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground mt-1">
                  <Gift className="w-4 h-4 text-accent" />
                  +{bonus.free_spins_count} free spins
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <DollarSign className="w-3.5 h-3.5" />
                Min ${bonus.min_deposit}
              </div>
              <div className={cn('flex items-center gap-1.5 font-medium', wageringColor)}>
                <Info className="w-3.5 h-3.5" />
                {bonus.wagering_requirement}x wager
              </div>
            </div>

            {bonus.expires_at && (
              <div className="mb-3 text-center">
                <span className="inline-flex items-center gap-1 text-xs text-casino-red">
                  <Clock className="w-3 h-3" />
                  Expires {new Date(bonus.expires_at).toLocaleDateString()}
                </span>
              </div>
            )}

            <a
              href={claimUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'w-full h-10 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 text-background no-underline transition-opacity hover:opacity-90',
                isHotDeal && 'bg-casino-red',
                isGoodDeal && !isHotDeal && 'bg-accent',
                !isHotDeal && !isGoodDeal && 'glass-button'
              )}
            >
              Claim offer
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="mt-2 py-1.5 text-xs text-muted-foreground hover:text-foreground flex items-center justify-center gap-1"
            >
              <Info className="w-3 h-3" />
              View terms
            </button>
          </div>

          {/* Back */}
          <div className="absolute inset-0 rounded-xl backface-hidden rotate-y-180 glass-card p-5 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground text-sm">Full terms</h3>
              <button
                type="button"
                onClick={() => setIsFlipped(false)}
                className="text-xs font-medium text-accent hover:underline"
              >
                Back
              </button>
            </div>
            <div className="flex-1 space-y-2 text-xs overflow-y-auto">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Validity</span>
                <span className="text-foreground">{bonus.time_limit_days} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Wagering</span>
                <span className={cn('font-medium', wageringColor)}>{bonus.wagering_requirement}x</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max bet</span>
                <span className="text-foreground">{bonus.max_bet > 0 ? `$${bonus.max_bet}` : '—'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max cashout</span>
                <span className="text-foreground truncate max-w-[120px]">
                  {bonus.max_cashout > 0 ? `$${bonus.max_cashout.toLocaleString()}` : '—'}
                </span>
              </div>
              <div className="pt-2">
                <p className="text-muted-foreground mb-1">Payment</p>
                <div className="flex gap-1.5 flex-wrap">
                  {bonus.payment_methods.includes('crypto') && (
                    <span className="bg-muted px-1.5 py-0.5 rounded text-[10px]">Crypto</span>
                  )}
                  {bonus.payment_methods.includes('credit_card') && (
                    <span className="bg-muted px-1.5 py-0.5 rounded text-[10px]">Card</span>
                  )}
                  {bonus.payment_methods.includes('ewallet') && (
                    <span className="bg-muted px-1.5 py-0.5 rounded text-[10px]">E-Wallet</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="flex-1 text-xs"
                onClick={() => setShowCalculator(true)}
              >
                <Calculator className="w-3 h-3 mr-1" />
                Calculator
              </Button>
              <a
                href={claimUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 h-8 rounded-lg glass-button text-sm no-underline"
              >
                Claim
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <Dialog open={showCalculator} onOpenChange={setShowCalculator}>
        <DialogContent className="sm:max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base">
              <CasinoLogoIcon iconId={bonus.casino_logo} className="w-5 h-5 text-accent" />
              {bonus.casino_name} – Calculator
            </DialogTitle>
          </DialogHeader>
          <WageringCalculator
            bonusPercentage={bonus.bonus_percentage || 100}
            maxBonusAmount={bonus.bonus_max_amount}
            wageringRequirement={bonus.wagering_requirement}
            minDeposit={bonus.min_deposit}
            maxBet={bonus.max_bet}
            timeLimitDays={bonus.time_limit_days}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
