export type BonusType = 'welcome' | 'nodeposit' | 'freespins' | 'reload' | 'cashback';

export interface CasinoBonus {
  // Casino Info
  id: string;
  casino_name: string;
  casino_logo: string;
  casino_url: string;
  
  // Bonus Details
  bonus_type: BonusType;
  bonus_title: string;
  bonus_percentage: number;
  bonus_max_amount: number;
  free_spins_count: number;
  free_spins_game: string | null;
  
  // Terms
  wagering_requirement: number;
  min_deposit: number;
  max_bet: number;
  time_limit_days: number;
  game_restrictions: string;
  max_cashout: number;
  
  // Geo
  countries_allowed: string[];
  countries_restricted: string[];
  payment_methods: string[];
  
  // Ratings
  overall_rating: number;
  bonus_value_score: number;
  wagering_fairness: number;
  
  // Meta
  featured: boolean;
  is_new: boolean;
  is_hot: boolean;
  exclusive: boolean;
  expires_at: string | null;
  last_verified: string;
}

export interface FilterState {
  bonusTypes: BonusType[];
  minAmount: number;
  maxAmount: number;
  wageringLevel: 'low' | 'medium' | 'high' | null;
  country: string | null;
  paymentMethods: string[];
  sortBy: 'rating' | 'amount' | 'wagering' | 'newest';
}

export interface PlatformStats {
  totalBonuses: number;
  totalValue: number;
  averageRating: number;
  newThisWeek: number;
  welcomeBonuses: number;
  averageWagering: number;
  noDepositCount: number;
  expiringCount: number;
}
