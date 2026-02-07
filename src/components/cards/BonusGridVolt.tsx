'use client';

import { motion } from 'framer-motion';
import { BonusCard3D } from './BonusCard3D';
import { CasinoBonus } from '@/types/bonus';

interface BonusGridVoltProps {
  bonuses: CasinoBonus[];
}

export function BonusGridVolt({ bonuses }: BonusGridVoltProps) {
  if (bonuses.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-slate-900/95 p-12 text-center shadow-xl shadow-black/30">
        <p className="text-xl font-semibold text-white mb-2">No bonuses found</p>
        <p className="text-gray-400">Adjust filters to see more results.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 items-start">
      {bonuses.map((bonus, index) => (
        <motion.div
          key={bonus.id}
          className="overflow-hidden rounded-2xl w-full flex justify-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ delay: index * 0.05, duration: 0.35 }}
        >
          <div className="w-full max-w-[380px] mx-auto">
            <BonusCard3D bonus={bonus} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
