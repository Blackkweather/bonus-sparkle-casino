import { HeroSection } from '@/components/hero/HeroSection';
import { FeaturedCarousel } from '@/components/carousel/FeaturedCarousel';
import { FilterPanel } from '@/components/filters/FilterPanel';
import { BonusGrid } from '@/components/cards/BonusGrid';
import { CategoryQuickLinks } from '@/components/categories/CategoryQuickLinks';
import { LiveStats } from '@/components/stats/LiveStats';
import { Footer } from '@/components/footer/Footer';
import { useBonusFilters } from '@/hooks/useBonusFilters';
import { mockBonuses } from '@/data/mockBonuses';
import { BonusType } from '@/types/bonus';

const Index = () => {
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

  const handleCategoryClick = (type: BonusType) => {
    clearFilters();
    toggleBonusType(type);
    // Scroll to bonus grid
    const bonusSection = document.getElementById('bonus-grid');
    if (bonusSection) {
      bonusSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with 3D */}
      <HeroSection />

      {/* Featured Carousel */}
      <FeaturedCarousel bonuses={mockBonuses} />

      {/* Category Quick Links */}
      <CategoryQuickLinks onCategoryClick={handleCategoryClick} />

      {/* Main Content: Filters + Bonus Grid */}
      <section id="bonus-grid" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              🎁 All Casino Bonuses
            </h2>
            <p className="text-muted-foreground">
              Compare {filteredBonuses.length} bonuses and find your perfect match
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filter Panel */}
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

            {/* Bonus Grid */}
            <div className="flex-1">
              <BonusGrid bonuses={filteredBonuses} />
            </div>
          </div>
        </div>
      </section>

      {/* Live Statistics */}
      <LiveStats />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
