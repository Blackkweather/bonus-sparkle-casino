'use client';

import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Star, ExternalLink, Calculator, Zap, Gift, CheckCircle, FileText, AlertTriangle, ArrowRight } from 'lucide-react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { CasinoBonus } from '@/types/bonus';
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

interface BonusCard3DProps {
  bonus: CasinoBonus;
  className?: string;
}

export function BonusCard3D({ bonus, className }: BonusCard3DProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const { ref: inViewRef, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const wageringColor =
    bonus.wagering_requirement <= 30
      ? 'text-jackpot-green'
      : bonus.wagering_requirement <= 40
        ? 'text-lightning-gold'
        : 'text-vip-red';

  const claimUrl = bonus.casino_url;

  return (
    <>
      <motion.div
        ref={(node) => {
          cardRef.current = node;
          (inViewRef as (node?: HTMLDivElement | null) => void)(node);
        }}
        className={cn('relative w-full min-h-[420px] h-full cursor-pointer overflow-hidden flex flex-col', className)}
        style={{ perspective: '1000px' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{
          scale: 1.02,
          transition: { duration: 0.2 },
        }}
        onClick={() => setIsFlipped((prev) => !prev)}
      >
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{
            transformStyle: 'preserve-3d',
            rotateX,
            rotateY,
            boxShadow: isFlipped ? 'none' : '0 4px 24px rgba(0,0,0,0.4)',
          }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
          {/* Front */}
          <div
            className={cn(
              'absolute inset-0 w-full h-full rounded-2xl backface-hidden p-5 sm:p-6 flex flex-col min-h-[420px] overflow-hidden border border-white/10',
              'bg-slate-800/98 shadow-lg shadow-black/30',
              '[transform:rotateY(0deg)]'
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 rounded-lg bg-slate-700/80 border border-white/10 flex items-center justify-center shrink-0">
                <CasinoLogoIcon iconId={bonus.casino_logo} className="w-7 h-7 text-amber-400" />
              </div>
              <div className="flex items-center gap-2">
                {bonus.exclusive && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-400 text-xs font-medium border border-amber-500/30">
                    <Zap className="w-3 h-3" />
                    EXCLUSIVE
                  </span>
                )}
                <span className="flex items-center gap-1 text-sm font-medium text-slate-400">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {bonus.overall_rating}
                </span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white mb-1">{bonus.casino_name}</h3>
            <div className="h-px bg-white/10 my-2" />

            <div className="space-y-2 mb-3 flex-shrink-0">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {inView && (
                    <>
                      <CountUp end={bonus.bonus_percentage} duration={1.2} />% UP TO
                    </>
                  )}
                  {!inView && `${bonus.bonus_percentage}% UP TO`}
                </p>
                <p className="text-lg sm:text-xl font-bold text-amber-400">
                  ${inView ? <CountUp end={bonus.bonus_max_amount} duration={1.2} separator="," /> : bonus.bonus_max_amount.toLocaleString()}
                </p>
              </div>
              {bonus.free_spins_count > 0 && (
                <p className="text-lg text-gray-300 inline-flex items-center gap-2">
                  <Gift className="w-5 h-5 text-neon-cyan shrink-0" />
                  + {bonus.free_spins_count} FREE SPINS
                  {bonus.free_spins_game && ` on ${bonus.free_spins_game}`}
                </p>
              )}
              {bonus.exclusive && (
                <p className="text-sm text-emerald-400 font-medium inline-flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  +20% extra via our link
                </p>
              )}
            </div>

            <div className="space-y-1.5 text-sm text-gray-400 mb-3 flex-shrink-0">
              <p>Min Deposit: ${bonus.min_deposit}</p>
              <p className={cn('inline-flex items-center gap-1.5', wageringColor)}>
                <CheckCircle className="w-4 h-4 shrink-0" />
                Wagering: {bonus.wagering_requirement}x
              </p>
              <p>Valid: {bonus.time_limit_days} days</p>
            </div>

            <div className="mt-auto flex-shrink-0 pt-3 space-y-2">
              <div className="flex gap-2">
                <Link
                  to={`/bonus/${bonus.id}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium text-sm border border-white/20 text-gray-200 hover:bg-white/10 hover:border-electric-purple/50 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  View details
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <motion.a
                  href={claimUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm text-slate-900 bg-gradient-to-r from-lightning-gold to-amber-400 hover:from-amber-400 hover:to-lightning-gold transition-all shadow-lg shadow-amber-500/20"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  Claim offer
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
              <p className="text-center text-xs text-gray-500">Verified · Opens casino in new tab</p>
            </div>
          </div>

          {/* Back */}
          <div
            className={cn(
              'absolute inset-0 w-full h-full rounded-2xl backface-hidden p-6 flex flex-col overflow-y-auto border border-white/10',
              'bg-slate-800/98 shadow-lg shadow-black/30',
              '[transform:rotateY(180deg)]'
            )}
          >
            <h3 className="text-lg font-bold text-white mb-3 inline-flex items-center gap-2">
              <FileText className="w-5 h-5 text-lightning-gold shrink-0" />
              Complete Terms
            </h3>
            <div className="space-y-3 text-sm flex-1">
              <div>
                <p className="text-jackpot-green font-medium mb-1 inline-flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  What&apos;s Included
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-0.5">
                  <li>{bonus.bonus_percentage}% match up to ${bonus.bonus_max_amount.toLocaleString()}</li>
                  {bonus.free_spins_count > 0 && (
                    <li>{bonus.free_spins_count} spins on {bonus.free_spins_game || 'selected slots'}</li>
                  )}
                  {bonus.exclusive && <li>+20% exclusive boost</li>}
                </ul>
              </div>
              <div>
                <p className="text-lightning-gold font-medium mb-1 inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Requirements
                </p>
                <ul className="list-disc list-inside text-gray-400 space-y-0.5">
                  <li>{bonus.wagering_requirement}x wagering (bonus + deposit)</li>
                  <li>Max bet ${bonus.max_bet}/spin</li>
                  <li>{bonus.game_restrictions}</li>
                  <li>{bonus.time_limit_days} day expiry</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t border-white/10 flex-shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="flex-1 border-white/20 text-gray-300 hover:bg-white/10"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCalculator(true);
                }}
              >
                <Calculator className="w-4 h-4 mr-1" />
                Calculator
              </Button>
              <a
                href={claimUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-gradient-to-r from-lightning-gold to-amber-400 text-slate-900 text-sm font-semibold no-underline hover:opacity-95 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                Claim offer
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <Dialog open={showCalculator} onOpenChange={setShowCalculator}>
        <DialogContent
          className="sm:max-w-md bg-slate-900 border-white/10 text-white"
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base">
              <CasinoLogoIcon iconId={bonus.casino_logo} className="w-5 h-5 text-lightning-gold" />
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
