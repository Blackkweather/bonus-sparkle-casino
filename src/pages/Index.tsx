import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CinematicScrollHero } from '@/components/hero/CinematicScrollHero';
import { FeaturedCarousel3D } from '@/components/carousel/FeaturedCarousel3D';
import { FilterPanel } from '@/components/filters/FilterPanel';
import { BonusGridVolt } from '@/components/cards/BonusGridVolt';
import { TrustSection } from '@/components/trust/TrustSection';
import { useBonusFilters } from '@/hooks/useBonusFilters';
import { motion } from 'framer-motion';
import { mockBonuses } from '@/data/mockBonuses';

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#bonus-grid') {
      document.getElementById('bonus-grid')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const {
    filters,
    filteredBonuses,
    bonusTypeCounts,
    activeFilterCount,
    toggleBonusType,
    togglePaymentMethod,
    updateFilter,
    clearFilters,
  } = useBonusFilters();

  return (
    <div className="bg-dark-bg">
      <CinematicScrollHero />

      <FeaturedCarousel3D bonuses={mockBonuses} />

      <section
        id="bonus-grid"
        className="py-16 md:py-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-volt-ambient opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative max-w-7xl">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 font-display tracking-tight">
              Compare & claim verified bonuses
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl">
              {filteredBonuses.length} offers updated daily
              {activeFilterCount > 0 && ` · ${activeFilterCount} filter${activeFilterCount > 1 ? 's' : ''} applied`}
            </p>
            {filteredBonuses.length > 0 && (
              <div className="flex flex-wrap gap-x-6 gap-y-1 mt-4 text-sm text-gray-400">
                <span>
                  Total value: <strong className="text-lightning-gold">${filteredBonuses.reduce((s, b) => s + b.bonus_max_amount, 0).toLocaleString()}</strong>
                </span>
                <span>
                  Free spins: <strong className="text-white">{filteredBonuses.reduce((s, b) => s + b.free_spins_count, 0).toLocaleString()}</strong>
                </span>
              </div>
            )}
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <FilterPanel
                filters={filters}
                bonusTypeCounts={bonusTypeCounts}
                activeFilterCount={activeFilterCount}
                resultCount={filteredBonuses.length}
                onToggleBonusType={toggleBonusType}
                onTogglePaymentMethod={togglePaymentMethod}
                onUpdateFilter={updateFilter}
                onClearFilters={clearFilters}
              />
            </motion.div>
            <motion.div
              className="flex-1 min-w-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 }}
            >
              <BonusGridVolt bonuses={filteredBonuses} />
            </motion.div>
          </div>
        </div>
      </section>

      <TrustSection />
    </div>
  );
};

export default Index;
