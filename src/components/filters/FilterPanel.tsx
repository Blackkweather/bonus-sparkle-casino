import { motion, AnimatePresence } from 'framer-motion';
import { 
  Filter, 
  X, 
  Gift, 
  Sparkles, 
  Coins, 
  RefreshCw,
  Percent,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { FilterState, BonusType } from '@/types/bonus';
import { countries, paymentMethods } from '@/data/mockBonuses';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

interface FilterPanelProps {
  filters: FilterState;
  bonusTypeCounts: Record<BonusType | 'reload', number>;
  activeFilterCount: number;
  resultCount: number;
  onToggleBonusType: (type: BonusType) => void;
  onTogglePaymentMethod: (method: string) => void;
  onUpdateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onClearFilters: () => void;
}

const bonusTypeConfig: Array<{ type: BonusType; icon: React.ElementType; label: string }> = [
  { type: 'welcome', icon: Gift, label: 'Welcome Bonus' },
  { type: 'nodeposit', icon: Sparkles, label: 'No Deposit' },
  { type: 'freespins', icon: Coins, label: 'Free Spins' },
  { type: 'cashback', icon: RefreshCw, label: 'Cashback' },
  { type: 'reload', icon: Percent, label: 'Reload' },
];

function FilterContent({
  filters,
  bonusTypeCounts,
  onToggleBonusType,
  onTogglePaymentMethod,
  onUpdateFilter,
  onClearFilters,
}: Omit<FilterPanelProps, 'activeFilterCount' | 'resultCount'>) {
  return (
    <div className="space-y-6">
      {/* Bonus Type */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Gift className="w-4 h-4 text-casino-purple" />
          Bonus Type
        </h3>
        <div className="space-y-2">
          {bonusTypeConfig.map(({ type, icon: Icon, label }) => (
            <label 
              key={type}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={filters.bonusTypes.includes(type)}
                  onCheckedChange={() => onToggleBonusType(type)}
                  className="border-border data-[state=checked]:bg-casino-purple data-[state=checked]:border-casino-purple"
                />
                <Icon className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {label}
                </span>
              </div>
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                {bonusTypeCounts[type]}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Bonus Amount Range */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Coins className="w-4 h-4 text-casino-gold" />
          Bonus Amount
        </h3>
        <div className="px-1">
          <Slider
            value={[filters.minAmount, filters.maxAmount]}
            min={0}
            max={5000}
            step={100}
            onValueChange={([min, max]) => {
              onUpdateFilter('minAmount', min);
              onUpdateFilter('maxAmount', max);
            }}
            className="mb-3"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>${filters.minAmount.toLocaleString()}</span>
            <span>${filters.maxAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Wagering Requirements */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-casino-green" />
          Wagering Requirements
        </h3>
        <div className="space-y-2">
          {[
            { value: 'low' as const, label: 'Low (20x-30x)', color: 'text-casino-green' },
            { value: 'medium' as const, label: 'Medium (30x-40x)', color: 'text-casino-gold' },
            { value: 'high' as const, label: 'High (40x+)', color: 'text-casino-red' },
          ].map(({ value, label, color }) => (
            <label 
              key={value}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div 
                className={cn(
                  "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors",
                  filters.wageringLevel === value 
                    ? "border-casino-purple" 
                    : "border-border"
                )}
                onClick={() => onUpdateFilter(
                  'wageringLevel', 
                  filters.wageringLevel === value ? null : value
                )}
              >
                {filters.wageringLevel === value && (
                  <div className="w-2 h-2 rounded-full bg-casino-purple" />
                )}
              </div>
              <span className={cn("text-sm", color)}>{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Country Selector */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">
          🌍 Your Country
        </h3>
        <Select
          value={filters.country || ''}
          onValueChange={(value) => onUpdateFilter('country', value || null)}
        >
          <SelectTrigger className="w-full bg-secondary border-border">
            <SelectValue placeholder="Select country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Countries</SelectItem>
            {countries.map((country) => (
              <SelectItem key={country.code} value={country.code}>
                {country.flag} {country.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Payment Methods */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">
          💳 Payment Methods
        </h3>
        <div className="space-y-2">
          {paymentMethods.map(({ id, name, icon }) => (
            <label 
              key={id}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <Checkbox
                checked={filters.paymentMethods.includes(id)}
                onCheckedChange={() => onTogglePaymentMethod(id)}
                className="border-border data-[state=checked]:bg-casino-purple data-[state=checked]:border-casino-purple"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {icon} {name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button 
        variant="outline" 
        className="w-full border-border"
        onClick={onClearFilters}
      >
        <X className="w-4 h-4 mr-2" />
        Clear All Filters
      </Button>
    </div>
  );
}

export function FilterPanel(props: FilterPanelProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button 
            variant="outline" 
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 glass-card border-border shadow-lg"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
            {props.activeFilterCount > 0 && (
              <Badge className="ml-2 bg-casino-purple">
                {props.activeFilterCount}
              </Badge>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="glass-card border-t border-border max-h-[80vh] overflow-y-auto">
          <SheetHeader className="mb-4">
            <SheetTitle className="flex items-center justify-between">
              <span>Filters</span>
              <span className="text-sm font-normal text-muted-foreground">
                {props.resultCount} results
              </span>
            </SheetTitle>
          </SheetHeader>
          <FilterContent {...props} />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-72 shrink-0"
    >
      <div className="glass-card p-5 sticky top-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Filter className="w-5 h-5 text-casino-purple" />
            Filters
          </h2>
          <span className="text-sm text-muted-foreground">
            {props.resultCount} results
          </span>
        </div>
        
        {/* Active Filters Pills */}
        <AnimatePresence>
          {props.activeFilterCount > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-2 mb-4"
            >
              {props.filters.bonusTypes.map((type) => (
                <Badge 
                  key={type}
                  variant="secondary"
                  className="cursor-pointer hover:bg-destructive/20"
                  onClick={() => props.onToggleBonusType(type)}
                >
                  {type}
                  <X className="w-3 h-3 ml-1" />
                </Badge>
              ))}
              {props.filters.country && (
                <Badge 
                  variant="secondary"
                  className="cursor-pointer hover:bg-destructive/20"
                  onClick={() => props.onUpdateFilter('country', null)}
                >
                  {countries.find(c => c.code === props.filters.country)?.flag} {props.filters.country}
                  <X className="w-3 h-3 ml-1" />
                </Badge>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <FilterContent {...props} />
      </div>
    </motion.aside>
  );
}
