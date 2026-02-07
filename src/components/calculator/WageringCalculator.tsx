import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  DollarSign,
  Clock,
  AlertTriangle,
  CheckCircle,
  Info,
  TrendingUp,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

interface WageringCalculatorProps {
  bonusPercentage: number;
  maxBonusAmount: number;
  wageringRequirement: number;
  minDeposit: number;
  maxBet?: number;
  timeLimitDays?: number;
  className?: string;
  compact?: boolean;
}

export function WageringCalculator({
  bonusPercentage,
  maxBonusAmount,
  wageringRequirement,
  minDeposit,
  maxBet = 5,
  timeLimitDays = 30,
  className,
  compact = false,
}: WageringCalculatorProps) {
  const [depositAmount, setDepositAmount] = useState(minDeposit);
  const [animatedWagering, setAnimatedWagering] = useState(0);
  const [animatedTime, setAnimatedTime] = useState(0);

  // Calculate bonus and wagering
  const calculations = useMemo(() => {
    const bonusAmount = Math.min(
      (depositAmount * bonusPercentage) / 100,
      maxBonusAmount
    );
    const totalPlaythrough = depositAmount + bonusAmount;
    const totalWagering = totalPlaythrough * wageringRequirement;

    // Estimate time to clear (assuming $50/hour average play with $5 bets)
    const avgBetsPerHour = 60; // ~1 bet per minute
    const avgBetSize = maxBet || 5;
    const turnoverPerHour = avgBetsPerHour * avgBetSize;
    const hoursToComplete = totalWagering / turnoverPerHour;
    const daysToComplete = hoursToComplete / 8; // 8 hours of play per day

    // Risk assessment
    const isHighRisk = wageringRequirement > 40;
    const isMediumRisk = wageringRequirement > 30 && wageringRequirement <= 40;
    const isLowRisk = wageringRequirement <= 30;

    // Feasibility check
    const isFeasible = daysToComplete <= timeLimitDays;

    return {
      bonusAmount,
      totalPlaythrough,
      totalWagering,
      hoursToComplete,
      daysToComplete,
      isHighRisk,
      isMediumRisk,
      isLowRisk,
      isFeasible,
    };
  }, [depositAmount, bonusPercentage, maxBonusAmount, wageringRequirement, maxBet, timeLimitDays]);

  // Animate the numbers
  useEffect(() => {
    const duration = 500;
    const startTime = Date.now();
    const startWagering = animatedWagering;
    const startTime2 = animatedTime;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setAnimatedWagering(
        startWagering + (calculations.totalWagering - startWagering) * eased
      );
      setAnimatedTime(
        startTime2 + (calculations.daysToComplete - startTime2) * eased
      );

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [calculations.totalWagering, calculations.daysToComplete]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (compact) {
    return (
      <div className={cn('space-y-3', className)}>
        <div className="flex items-center gap-2 text-sm">
          <Calculator className="w-4 h-4 text-casino-purple" />
          <span className="font-medium">Quick Calculator</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-muted-foreground" />
          <Input
            type="number"
            value={depositAmount}
            onChange={(e) =>
              setDepositAmount(Math.max(minDeposit, Number(e.target.value)))
            }
            className="h-8 w-24 text-sm"
            min={minDeposit}
          />
          <span className="text-xs text-muted-foreground">deposit</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="glass-card p-2 rounded-lg">
            <div className="text-muted-foreground">Wagering</div>
            <div className="font-bold text-foreground">
              {formatCurrency(animatedWagering)}
            </div>
          </div>
          <div className="glass-card p-2 rounded-lg">
            <div className="text-muted-foreground">Est. Time</div>
            <div className="font-bold text-foreground">
              {animatedTime.toFixed(1)} days
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={cn(
        'glass-card p-6 rounded-2xl space-y-6',
        className
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-casino-purple to-casino-gold flex items-center justify-center">
            <Calculator className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">Wagering Calculator</h3>
            <p className="text-xs text-muted-foreground">
              See what it takes to clear this bonus
            </p>
          </div>
        </div>
        <div
          className={cn(
            'px-3 py-1 rounded-full text-xs font-semibold',
            calculations.isLowRisk &&
              'bg-casino-green/20 text-casino-green border border-casino-green/30',
            calculations.isMediumRisk &&
              'bg-casino-gold/20 text-casino-gold border border-casino-gold/30',
            calculations.isHighRisk &&
              'bg-casino-red/20 text-casino-red border border-casino-red/30'
          )}
        >
          {calculations.isLowRisk && 'Fair Terms'}
          {calculations.isMediumRisk && 'Average Terms'}
          {calculations.isHighRisk && 'High Wagering'}
        </div>
      </div>

      {/* Deposit Input */}
      <div className="space-y-3">
        <label className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Your Deposit Amount</span>
          <span className="font-semibold text-foreground">
            {formatCurrency(depositAmount)}
          </span>
        </label>
        <div className="flex items-center gap-4">
          <Slider
            value={[depositAmount]}
            onValueChange={([value]) => setDepositAmount(value)}
            min={minDeposit}
            max={Math.min(maxBonusAmount * (100 / bonusPercentage), 10000)}
            step={10}
            className="flex-1"
          />
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="number"
              value={depositAmount}
              onChange={(e) =>
                setDepositAmount(Math.max(minDeposit, Number(e.target.value)))
              }
              className="w-28 pl-8 h-10"
              min={minDeposit}
            />
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Bonus Amount */}
        <motion.div
          className="glass-card p-4 rounded-xl"
          layout
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <TrendingUp className="w-4 h-4" />
            Bonus You'll Get
          </div>
          <div className="text-2xl font-bold text-casino-green">
            {formatCurrency(calculations.bonusAmount)}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {bonusPercentage}% up to {formatCurrency(maxBonusAmount)}
          </div>
        </motion.div>

        {/* Total Wagering */}
        <motion.div
          className={cn(
            'glass-card p-4 rounded-xl border-2',
            calculations.isLowRisk && 'border-casino-green/30',
            calculations.isMediumRisk && 'border-casino-gold/30',
            calculations.isHighRisk && 'border-casino-red/30'
          )}
          layout
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <DollarSign className="w-4 h-4" />
            Total Wagering
          </div>
          <div
            className={cn(
              'text-2xl font-bold',
              calculations.isLowRisk && 'text-casino-green',
              calculations.isMediumRisk && 'text-casino-gold',
              calculations.isHighRisk && 'text-casino-red'
            )}
          >
            {formatCurrency(animatedWagering)}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {wageringRequirement}x playthrough
          </div>
        </motion.div>

        {/* Time Estimate */}
        <motion.div className="glass-card p-4 rounded-xl" layout>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Clock className="w-4 h-4" />
            Est. Time to Clear
          </div>
          <div className="text-2xl font-bold text-foreground">
            ~{animatedTime.toFixed(1)} days
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            at 8 hrs/day, ${maxBet}/bet
          </div>
        </motion.div>

        {/* Feasibility */}
        <motion.div
          className={cn(
            'glass-card p-4 rounded-xl',
            calculations.isFeasible
              ? 'bg-casino-green/10'
              : 'bg-casino-red/10'
          )}
          layout
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            {calculations.isFeasible ? (
              <CheckCircle className="w-4 h-4 text-casino-green" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-casino-red" />
            )}
            Feasibility
          </div>
          <div
            className={cn(
              'text-lg font-bold',
              calculations.isFeasible ? 'text-casino-green' : 'text-casino-red'
            )}
          >
            {calculations.isFeasible ? 'Achievable' : 'Challenging'}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {timeLimitDays} day time limit
          </div>
        </motion.div>
      </div>

      {/* Warnings */}
      <AnimatePresence>
        {calculations.isHighRisk && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-start gap-3 p-4 rounded-xl bg-casino-red/10 border border-casino-red/20"
          >
            <AlertTriangle className="w-5 h-5 text-casino-red flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold text-casino-red mb-1">
                High Wagering Warning
              </p>
              <p className="text-muted-foreground">
                This bonus has {wageringRequirement}x wagering requirements.
                You'll need to bet {formatCurrency(calculations.totalWagering)}{' '}
                before you can withdraw. Consider if this is realistic for your
                playstyle.
              </p>
            </div>
          </motion.div>
        )}

        {!calculations.isFeasible && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-start gap-3 p-4 rounded-xl bg-casino-gold/10 border border-casino-gold/20"
          >
            <Info className="w-5 h-5 text-casino-gold flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold text-casino-gold mb-1">Time Constraint</p>
              <p className="text-muted-foreground">
                Based on average play (~8 hours/day), clearing this bonus in{' '}
                {timeLimitDays} days may be challenging. You'd need approximately{' '}
                {Math.ceil(calculations.hoursToComplete)} hours of play time.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Disclaimer */}
      <p className="text-xs text-muted-foreground text-center">
        * Estimates based on average play patterns. Actual results may vary based
        on game selection and RTP.
      </p>
    </motion.div>
  );
}
