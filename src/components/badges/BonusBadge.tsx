import { CasinoBonus } from '@/types/bonus';
import { cn } from '@/lib/utils';
import { Flame, Sparkles, Star, Zap, Trophy, Gift } from 'lucide-react';

interface BonusBadgeProps {
  type: 'hot' | 'new' | 'exclusive' | 'expiring' | 'top' | 'nowagering';
  className?: string;
}

const badgeConfig = {
  hot: {
    icon: Flame,
    label: 'HOT',
    className: 'bg-casino-red/20 text-casino-red border-casino-red/30 animate-pulse-glow',
  },
  new: {
    icon: Sparkles,
    label: 'NEW',
    className: 'bg-casino-purple/20 text-casino-purple border-casino-purple/30',
  },
  exclusive: {
    icon: Star,
    label: 'EXCLUSIVE',
    className: 'bg-casino-gold/20 text-casino-gold border-casino-gold/30',
  },
  expiring: {
    icon: Zap,
    label: 'ENDING SOON',
    className: 'bg-orange-500/20 text-orange-400 border-orange-500/30 animate-pulse',
  },
  top: {
    icon: Trophy,
    label: 'TOP PICK',
    className: 'bg-casino-green/20 text-casino-green border-casino-green/30',
  },
  nowagering: {
    icon: Gift,
    label: 'NO WAGERING',
    className: 'bg-gradient-to-r from-casino-purple/20 to-casino-gold/20 text-foreground border-casino-gold/30',
  },
};

export function BonusBadge({ type, className }: BonusBadgeProps) {
  const config = badgeConfig[type];
  const Icon = config.icon;

  return (
    <div 
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border',
        config.className,
        className
      )}
    >
      <Icon className="w-3 h-3" />
      <span>{config.label}</span>
    </div>
  );
}

export function getBonusBadges(bonus: CasinoBonus): Array<'hot' | 'new' | 'exclusive' | 'expiring' | 'top'> {
  const badges: Array<'hot' | 'new' | 'exclusive' | 'expiring' | 'top'> = [];
  
  if (bonus.is_hot) badges.push('hot');
  if (bonus.is_new) badges.push('new');
  if (bonus.exclusive) badges.push('exclusive');
  if (bonus.expires_at) {
    const expiryDate = new Date(bonus.expires_at);
    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (daysUntilExpiry <= 7 && daysUntilExpiry > 0) badges.push('expiring');
  }
  if (bonus.featured) badges.push('top');
  
  return badges;
}
