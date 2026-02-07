import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import { JackpotIcon, CrownIcon, SlotMachineIcon } from '@/components/icons/CasinoIcons';
import { Flame, Gem, Shield, CheckCircle } from 'lucide-react';

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      exit={{ y: -100 }}
      className="relative bg-gradient-to-r from-casino-purple via-casino-gold to-casino-purple text-white py-3 overflow-hidden"
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 animate-float-slow">
          <JackpotIcon className="w-8 h-8" />
        </div>
        <div className="absolute top-0 right-20 animate-float-medium">
          <CrownIcon className="w-6 h-6" />
        </div>
        <div className="absolute top-0 left-1/3 animate-float-fast">
          <JackpotIcon className="w-7 h-7" />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center justify-center gap-4 text-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center justify-center"
          >
            <SlotMachineIcon className="w-8 h-8 text-white" />
          </motion.div>
          
          <div className="flex-1 max-w-2xl flex items-center gap-2 flex-wrap justify-center">
            <Flame className="w-5 h-5 text-yellow-300 flex-shrink-0" />
            <span className="font-bold text-sm md:text-base">
              LIMITED TIME: Up to <span className="text-yellow-300">$250,000</span> in Welcome Bonuses + <span className="text-yellow-300">500 Free Spins</span>!
            </span>
            <span className="hidden md:inline-flex items-center gap-3 text-sm opacity-90">
              <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> Verified Safe & Secure</span>
              <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Licensed Operators Only</span>
            </span>
          </div>

          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="flex items-center justify-center"
          >
            <Gem className="w-8 h-8 text-white" />
          </motion.div>

          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close banner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
