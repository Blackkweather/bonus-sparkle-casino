import type { LucideIcon } from 'lucide-react';
import {
  Dices,
  Crosshair,
  Zap,
  Swords,
  Gem,
  Loader2,
  Cloud,
  Layers,
  Clover,
  PawPrint,
  Waves,
} from 'lucide-react';
import { SlotMachineIcon, PokerChipIcon } from './CasinoIcons';
import { cn } from '@/lib/utils';

export type CasinoLogoId =
  | 'slots'
  | 'dice'
  | 'target'
  | 'roo'
  | 'swords'
  | 'diamond'
  | 'vortex'
  | 'cloud'
  | 'cards'
  | 'clover'
  | 'wolf'
  | 'waves';

type IconComponent = LucideIcon | React.ComponentType<{ className?: string }>;

const iconMap: Record<string, IconComponent> = {
  slots: SlotMachineIcon,
  dice: Dices,
  target: Crosshair,
  roo: Zap,
  swords: Swords,
  diamond: Gem,
  vortex: Loader2,
  cloud: Cloud,
  cards: Layers,
  clover: Clover,
  wolf: PawPrint,
  waves: Waves,
};

interface CasinoLogoIconProps {
  iconId: string;
  className?: string;
}

export function CasinoLogoIcon({ iconId, className }: CasinoLogoIconProps) {
  const Icon = iconMap[iconId] ?? PokerChipIcon;
  return <Icon className={cn('w-6 h-6', className)} />;
}
