import { motion } from 'framer-motion';
import { BonusType } from '@/types/bonus';
import { 
  JackpotIcon, 
  PokerChipIcon, 
  SlotMachineIcon, 
  CrownIcon 
} from '@/components/icons/CasinoIcons';

interface QuickFilterWizardProps {
  onFilterSelect: (type: BonusType | null) => void;
}

const filterOptions = [
  {
    type: 'welcome' as BonusType,
    icon: JackpotIcon,
    label: 'Biggest Bonuses',
    description: 'Max value welcome offers',
    color: 'from-purple-500 to-pink-500',
  },
  {
    type: 'nodeposit' as BonusType,
    icon: PokerChipIcon,
    label: 'No Risk',
    description: 'Free bonuses, no deposit',
    color: 'from-green-500 to-emerald-500',
  },
  {
    type: 'freespins' as BonusType,
    icon: SlotMachineIcon,
    label: 'Free Spins',
    description: 'Most free spins',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    type: null,
    icon: CrownIcon,
    label: 'Low Wagering',
    description: 'Easy to withdraw',
    color: 'from-yellow-500 to-orange-500',
  }
];

export function QuickFilterWizard({ onFilterSelect }: QuickFilterWizardProps) {
  return (
    <section className="py-12 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="gradient-text">What are you looking for?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose your priority and we'll show you the best matches
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {filterOptions.map((option, index) => (
            <motion.button
              key={option.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                onFilterSelect(option.type);
                // Scroll to bonus grid
                document.getElementById('bonus-grid')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="relative group"
            >
              <div className="glass-card p-6 h-full flex flex-col items-center text-center gap-3 hover:shimmer-border transition-all">
                {/* Icon with gradient background */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${option.color} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-shadow`}>
                  <option.icon className="w-8 h-8" />
                </div>

                {/* Label */}
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-1">
                    {option.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {option.description}
                  </p>
                </div>

                {/* Hover indicator */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-casino-purple/50 rounded-xl transition-colors" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Quick stats banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 glass-card p-6 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold gradient-text mb-1">85%</div>
              <div className="text-xs text-muted-foreground">Match Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-1">24/7</div>
              <div className="text-xs text-muted-foreground">Support</div>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-1">$2.5M+</div>
              <div className="text-xs text-muted-foreground">Total Value</div>
            </div>
            <div>
              <div className="text-2xl font-bold gradient-text mb-1">1,247</div>
              <div className="text-xs text-muted-foreground">Active Offers</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
