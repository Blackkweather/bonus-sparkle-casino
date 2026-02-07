import { motion } from 'framer-motion';
import { mockBonuses } from '@/data/mockBonuses';
import { BonusType } from '@/types/bonus';
import { cn } from '@/lib/utils';
import { 
  MoneyBagIcon, 
  PokerChipIcon, 
  SlotMachineIcon, 
  CasinoChipStackIcon 
} from '@/components/icons/CasinoIcons';

const categories = [
  { 
    type: 'welcome' as BonusType, 
    icon: MoneyBagIcon, 
    label: 'Welcome Bonuses',
    description: 'Best first deposit offers',
    gradient: 'from-casino-purple to-casino-purple/50',
  },
  { 
    type: 'nodeposit' as BonusType, 
    icon: PokerChipIcon, 
    label: 'No Deposit',
    description: 'Free bonuses, no risk',
    gradient: 'from-casino-gold to-casino-gold/50',
  },
  { 
    type: 'freespins' as BonusType, 
    icon: SlotMachineIcon, 
    label: 'Free Spins',
    description: 'Spin the reels for free',
    gradient: 'from-casino-green to-casino-green/50',
  },
  { 
    type: 'cashback' as BonusType, 
    icon: CasinoChipStackIcon, 
    label: 'Cashback',
    description: 'Get money back on losses',
    gradient: 'from-casino-red to-casino-red/50',
  },
];

interface CategoryQuickLinksProps {
  onCategoryClick?: (type: BonusType) => void;
}

export function CategoryQuickLinks({ onCategoryClick }: CategoryQuickLinksProps) {
  const getCategoryCount = (type: BonusType) => 
    mockBonuses.filter(b => b.bonus_type === type).length;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center justify-center gap-3">
            <LayoutGrid className="w-8 h-8 text-casino-gold" />
            Browse by Category
          </h2>
          <p className="text-muted-foreground">
            Find the perfect bonus type for your play style
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const count = getCategoryCount(category.type);
            
            return (
              <motion.button
                key={category.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onCategoryClick?.(category.type)}
                className={cn(
                  "glass-card p-6 text-left group cursor-pointer relative overflow-hidden",
                  "hover:shadow-lg transition-shadow"
                )}
              >
                {/* Background gradient on hover */}
                <div 
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity",
                    category.gradient
                  )} 
                />
                
                <div className="relative z-10">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                    "bg-gradient-to-br",
                    category.gradient
                  )}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {category.label}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {category.description}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {count} offers
                    </span>
                    <span className="text-casino-purple">→</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
