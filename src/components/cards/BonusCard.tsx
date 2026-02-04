import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Gift, Percent, Clock, DollarSign, ExternalLink, Info } from 'lucide-react';
import { CasinoBonus } from '@/types/bonus';
import { BonusBadge, getBonusBadges } from '@/components/badges/BonusBadge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface BonusCardProps {
  bonus: CasinoBonus;
  className?: string;
}

export function BonusCard({ bonus, className }: BonusCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const badges = getBonusBadges(bonus);

  const wageringColor = bonus.wagering_requirement <= 30 
    ? 'text-casino-green' 
    : bonus.wagering_requirement <= 40 
    ? 'text-casino-gold' 
    : 'text-casino-red';

  return (
    <div 
      className={cn("perspective-container w-full h-[420px]", className)}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front of Card */}
        <div className={cn(
          "absolute inset-0 backface-hidden glass-card p-6 flex flex-col",
          bonus.featured && "shimmer-border"
        )}>
          {/* Header with Logo & Badges */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-2xl">
                {bonus.casino_logo}
              </div>
              <div>
                <h3 className="font-bold text-foreground">{bonus.casino_name}</h3>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={cn(
                        "w-3 h-3",
                        i < Math.floor(bonus.overall_rating) 
                          ? "text-casino-gold fill-casino-gold" 
                          : "text-muted-foreground"
                      )} 
                    />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">
                    {bonus.overall_rating}
                  </span>
                </div>
              </div>
            </div>
            
            {/* Badges */}
            <div className="flex flex-col gap-1">
              {badges.slice(0, 2).map((badge) => (
                <BonusBadge key={badge} type={badge} />
              ))}
            </div>
          </div>

          {/* Main Bonus Display */}
          <div className="flex-1 flex flex-col justify-center text-center mb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Percent className="w-6 h-6 text-casino-purple" />
              <span className="text-4xl font-bold gradient-text">
                {bonus.bonus_percentage > 0 ? `${bonus.bonus_percentage}%` : 'FREE'}
              </span>
            </div>
            
            {bonus.bonus_max_amount > 0 && (
              <p className="text-2xl font-bold text-foreground mb-2">
                UP TO ${bonus.bonus_max_amount.toLocaleString()}
              </p>
            )}
            
            {bonus.free_spins_count > 0 && (
              <div className="flex items-center justify-center gap-2 text-casino-gold">
                <Gift className="w-5 h-5" />
                <span className="font-semibold">
                  + {bonus.free_spins_count} Free Spins
                  {bonus.free_spins_game && (
                    <span className="text-muted-foreground text-sm ml-1">
                      on {bonus.free_spins_game}
                    </span>
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Min:</span>
              <span className="font-medium text-foreground">${bonus.min_deposit}</span>
            </div>
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Wager:</span>
              <span className={cn("font-medium", wageringColor)}>
                {bonus.wagering_requirement}x
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <Button className="w-full glass-button h-12 text-foreground font-semibold">
            Claim Bonus
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Back of Card */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 glass-card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground flex items-center gap-2">
              <Info className="w-5 h-5 text-casino-purple" />
              Full Terms
            </h3>
            <span className="text-xs text-muted-foreground">
              Verified: {new Date(bonus.last_verified).toLocaleDateString()}
            </span>
          </div>

          {/* Terms List */}
          <div className="flex-1 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Validity Period</span>
              <span className="font-medium text-foreground">{bonus.time_limit_days} days</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-muted-foreground">Wagering Requirement</span>
              <span className={cn("font-medium", wageringColor)}>
                {bonus.wagering_requirement}x
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Bet</span>
              <span className="font-medium text-foreground">
                {bonus.max_bet > 0 ? `$${bonus.max_bet}` : 'No limit'}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-muted-foreground">Max Cashout</span>
              <span className="font-medium text-foreground">
                {bonus.max_cashout > 0 ? `$${bonus.max_cashout.toLocaleString()}` : 'No limit'}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-muted-foreground">Game Contribution</span>
              <span className="font-medium text-foreground text-right max-w-[150px] truncate">
                {bonus.game_restrictions}
              </span>
            </div>

            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">
                <Clock className="w-3 h-3 inline mr-1" />
                {bonus.expires_at 
                  ? `Expires: ${new Date(bonus.expires_at).toLocaleDateString()}`
                  : 'No expiry date'
                }
              </p>
            </div>

            {/* Payment Methods */}
            <div className="pt-2">
              <p className="text-xs text-muted-foreground mb-1">Payment Methods:</p>
              <div className="flex gap-2">
                {bonus.payment_methods.includes('crypto') && (
                  <span className="text-xs bg-secondary px-2 py-1 rounded">🪙 Crypto</span>
                )}
                {bonus.payment_methods.includes('credit_card') && (
                  <span className="text-xs bg-secondary px-2 py-1 rounded">💳 Card</span>
                )}
                {bonus.payment_methods.includes('ewallet') && (
                  <span className="text-xs bg-secondary px-2 py-1 rounded">📱 E-Wallet</span>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-4">
            <Button variant="outline" className="flex-1 border-border">
              View Details
            </Button>
            <Button className="flex-1 glass-button text-foreground">
              Claim
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
