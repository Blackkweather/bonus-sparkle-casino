'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function GlassmorphicSearchBar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/#bonus-grid?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/#bonus-grid');
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className={cn(
        'w-full max-w-2xl mx-auto rounded-2xl overflow-hidden',
        'bg-white/5 border border-white/10 backdrop-blur-xl',
        'shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
      )}
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="flex items-center gap-3 px-5 py-4">
        <Search className="w-5 h-5 text-gray-400 shrink-0" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search casinos or bonus types..."
          className={cn(
            'flex-1 min-w-0 bg-transparent text-white placeholder:text-gray-500',
            'text-base outline-none border-none'
          )}
          aria-label="Search bonuses"
        />
        <motion.button
          type="submit"
          className={cn(
            'shrink-0 px-5 py-2.5 rounded-xl font-semibold text-sm',
            'bg-gradient-to-r from-electric-purple to-lightning-gold text-dark-bg'
          )}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          Search
        </motion.button>
      </div>
    </motion.form>
  );
}
