import { motion, AnimatePresence } from 'framer-motion';
import { 
  Filter, 
  X, 
  Gift, 
  Sparkles, 
  Coins, 
  RefreshCw,
  Percent,
  ChevronDown,
  CreditCard,
  Smartphone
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
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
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
                  className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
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
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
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
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
          Wagering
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
                    ? "border-primary bg-primary/10"
                    : "border-border"
                )}
                onClick={() => onUpdateFilter(
                  'wageringLevel', 
                  filters.wageringLevel === value ? null : value
                )}
              >
                {filters.wageringLevel === value && (
                  <div className="w-2 h-2 rounded-full bg-primary" />
                )}
              </div>
              <span className={cn("text-sm", color)}>{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Country Selector */}
      <div>
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
          Country
        </h3>
        <Select
          value={filters.country || 'all'}
          onValueChange={(value) => onUpdateFilter('country', value === 'all' ? null : value)}
        >
          <SelectTrigger className="w-full bg-secondary border-border">
            <SelectValue placeholder="Select country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Countries</SelectItem>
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
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
          Payment
        </h3>
        <div className="space-y-2">
          {paymentMethods.map(({ id, name, iconId }) => {
            const PaymentIcon = iconId === 'crypto' ? Coins : iconId === 'credit_card' ? CreditCard : Smartphone;
            return (
              <label 
                key={id}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <Checkbox
                  checked={filters.paymentMethods.includes(id)}
                  onCheckedChange={() => onTogglePaymentMethod(id)}
                  className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <PaymentIcon className="w-4 h-4 text-muted-foreground group-hover:text-casino-gold transition-colors" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {name}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="ghost"
        size="sm"
        className="w-full text-muted-foreground"
        onClick={onClearFilters}
      >
        <X className="w-3.5 h-3.5 mr-2" />
        Clear filters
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
            size="sm"
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-card border-border shadow-lg rounded-full"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
            {props.activeFilterCount > 0 && (
              <Badge className="ml-2 bg-primary">
                {props.activeFilterCount}
              </Badge>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="bg-card border-t border-border max-h-[80vh] overflow-y-auto rounded-t-xl">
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
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="w-64 shrink-0"
    >
      <div className="rounded-xl border border-border bg-card p-4 sticky top-20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            Filters
          </h2>
          <span className="text-xs text-muted-foreground">
            {props.resultCount}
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
