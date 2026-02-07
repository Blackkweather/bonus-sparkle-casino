import { motion } from 'framer-motion';
import { 
  PokerChipIcon, 
  DiceIcon, 
  PlayingCardIcon, 
  DiamondIcon,
  CrownIcon 
} from '@/components/icons/CasinoIcons';

export function FloatingCasinoElements() {
  const elements = [
    { Icon: PokerChipIcon, x: '10%', y: '20%', delay: 0, duration: 8, color: 'text-casino-gold' },
    { Icon: DiceIcon, x: '85%', y: '15%', delay: 1, duration: 10, color: 'text-casino-purple' },
    { Icon: PlayingCardIcon, x: '15%', y: '70%', delay: 2, duration: 9, color: 'text-casino-red' },
    { Icon: DiamondIcon, x: '80%', y: '60%', delay: 0.5, duration: 11, color: 'text-casino-green' },
    { Icon: CrownIcon, x: '50%', y: '80%', delay: 1.5, duration: 7, color: 'text-casino-gold' },
    { Icon: PokerChipIcon, x: '90%', y: '40%', delay: 2.5, duration: 8.5, color: 'text-casino-purple' },
    { Icon: DiceIcon, x: '5%', y: '45%', delay: 1.2, duration: 9.5, color: 'text-casino-gold' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((element, index) => {
        const Icon = element.Icon;
        return (
          <motion.div
            key={index}
            className={`absolute ${element.color} opacity-10`}
            style={{ left: element.x, top: element.y }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: element.duration,
              delay: element.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Icon className="w-12 h-12" />
          </motion.div>
        );
      })}
    </div>
  );
}
