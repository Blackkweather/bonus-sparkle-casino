import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mockBonuses } from '@/data/mockBonuses';
import { CasinoLogoIcon } from '@/components/icons/CasinoLogoIcon';
import { Star, ExternalLink } from 'lucide-react';

const casinos = Array.from(
  new Map(mockBonuses.map((b) => [b.casino_name, { name: b.casino_name, logo: b.casino_logo, url: b.casino_url, rating: b.overall_rating, bonusCount: 0 }])).values()
).map((c) => ({
  ...c,
  bonusCount: mockBonuses.filter((b) => b.casino_name === c.name).length,
}));

export default function Casinos() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-display">
            Casinos <span className="gradient-text">we compare</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Licensed operators with verified bonuses. Click through to the casino to sign up.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {casinos.map((casino, i) => (
            <motion.a
              key={casino.name}
              href={casino.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 rounded-2xl flex items-center gap-4 hover:border-casino-gold/30 transition-colors no-underline text-foreground"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center text-casino-gold shrink-0">
                <CasinoLogoIcon iconId={casino.logo} className="w-7 h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-foreground truncate">{casino.name}</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 text-casino-gold fill-casino-gold" />
                  <span>{casino.rating}</span>
                  <span>·</span>
                  <span>{casino.bonusCount} bonus{casino.bonusCount !== 1 ? 'es' : ''}</span>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 text-muted-foreground shrink-0" />
            </motion.a>
          ))}
        </div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link to="/" className="text-casino-gold hover:underline">
            Back to bonus comparison
          </Link>
        </motion.p>
      </div>
    </div>
  );
}
