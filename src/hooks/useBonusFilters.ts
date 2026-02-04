import { useState, useCallback, useMemo } from 'react';
import { CasinoBonus, BonusType, FilterState } from '@/types/bonus';
import { mockBonuses } from '@/data/mockBonuses';

const initialFilters: FilterState = {
  bonusTypes: [],
  minAmount: 0,
  maxAmount: 5000,
  wageringLevel: null,
  country: null,
  paymentMethods: [],
  sortBy: 'rating',
};

export function useBonusFilters() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [searchQuery, setSearchQuery] = useState('');

  const updateFilter = useCallback(<K extends keyof FilterState>(
    key: K, 
    value: FilterState[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const toggleBonusType = useCallback((type: BonusType) => {
    setFilters(prev => ({
      ...prev,
      bonusTypes: prev.bonusTypes.includes(type)
        ? prev.bonusTypes.filter(t => t !== type)
        : [...prev.bonusTypes, type],
    }));
  }, []);

  const togglePaymentMethod = useCallback((method: string) => {
    setFilters(prev => ({
      ...prev,
      paymentMethods: prev.paymentMethods.includes(method)
        ? prev.paymentMethods.filter(m => m !== method)
        : [...prev.paymentMethods, method],
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(initialFilters);
    setSearchQuery('');
  }, []);

  const filteredBonuses = useMemo(() => {
    let result = [...mockBonuses];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(bonus => 
        bonus.casino_name.toLowerCase().includes(query) ||
        bonus.bonus_title.toLowerCase().includes(query) ||
        bonus.free_spins_game?.toLowerCase().includes(query)
      );
    }

    // Bonus type filter
    if (filters.bonusTypes.length > 0) {
      result = result.filter(bonus => 
        filters.bonusTypes.includes(bonus.bonus_type)
      );
    }

    // Amount range filter
    result = result.filter(bonus => 
      bonus.bonus_max_amount >= filters.minAmount &&
      bonus.bonus_max_amount <= filters.maxAmount
    );

    // Wagering level filter
    if (filters.wageringLevel) {
      result = result.filter(bonus => {
        const wr = bonus.wagering_requirement;
        switch (filters.wageringLevel) {
          case 'low': return wr <= 30;
          case 'medium': return wr > 30 && wr <= 40;
          case 'high': return wr > 40;
          default: return true;
        }
      });
    }

    // Country filter
    if (filters.country) {
      result = result.filter(bonus => 
        bonus.countries_allowed.includes(filters.country!) &&
        !bonus.countries_restricted.includes(filters.country!)
      );
    }

    // Payment method filter
    if (filters.paymentMethods.length > 0) {
      result = result.filter(bonus =>
        filters.paymentMethods.some(method => 
          bonus.payment_methods.includes(method)
        )
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'rating':
        result.sort((a, b) => b.overall_rating - a.overall_rating);
        break;
      case 'amount':
        result.sort((a, b) => b.bonus_max_amount - a.bonus_max_amount);
        break;
      case 'wagering':
        result.sort((a, b) => a.wagering_requirement - b.wagering_requirement);
        break;
      case 'newest':
        result.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0));
        break;
    }

    return result;
  }, [filters, searchQuery]);

  const bonusTypeCounts = useMemo(() => {
    return {
      welcome: mockBonuses.filter(b => b.bonus_type === 'welcome').length,
      nodeposit: mockBonuses.filter(b => b.bonus_type === 'nodeposit').length,
      freespins: mockBonuses.filter(b => b.bonus_type === 'freespins').length,
      cashback: mockBonuses.filter(b => b.bonus_type === 'cashback').length,
      reload: mockBonuses.filter(b => b.bonus_type === 'reload').length,
    };
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.bonusTypes.length > 0) count++;
    if (filters.minAmount > 0 || filters.maxAmount < 5000) count++;
    if (filters.wageringLevel) count++;
    if (filters.country) count++;
    if (filters.paymentMethods.length > 0) count++;
    return count;
  }, [filters]);

  return {
    filters,
    searchQuery,
    setSearchQuery,
    updateFilter,
    toggleBonusType,
    togglePaymentMethod,
    clearFilters,
    filteredBonuses,
    bonusTypeCounts,
    activeFilterCount,
  };
}
