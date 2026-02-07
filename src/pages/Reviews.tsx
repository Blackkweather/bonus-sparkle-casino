import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mockBonuses } from '@/data/mockBonuses';
import { CasinoLogoIcon } from '@/components/icons/CasinoLogoIcon';
import { Star, Shield, Zap, CreditCard } from 'lucide-react';

const casinos = Array.from(
  new Map(
    mockBonuses.map((b) => [
      b.casino_name,
      {
        name: b.casino_name,
        logo: b.casino_logo,
        url: b.casino_url,
        rating: b.overall_rating,
        wageringFairness: b.wagering_fairness,
        paymentMethods: b.payment_methods.length,
      },
    ])
  ).values()
);

export default function Reviews() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-display">
            Casino <span className="gradient-text">Reviews</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Quick overviews of each operator. For full bonus terms, use our comparator.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {casinos.map((c, i) => (
            <motion.article
              key={c.name}
              className="glass-card p-6 rounded-2xl"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center text-casino-gold shrink-0">
                  <CasinoLogoIcon iconId={c.logo} className="w-7 h-7" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-bold text-foreground text-lg">{c.name}</h2>
                  <div className="flex items-center gap-2 mt-1 text-sm">
                    <Star className="w-4 h-4 text-casino-gold fill-casino-gold" />
                    <span className="text-muted-foreground">{c.rating} / 5</span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5" /> Wagering fairness {c.wageringFairness}/10
                    </span>
                    <span className="flex items-center gap-1">
                      <CreditCard className="w-3.5 h-3.5" /> {c.paymentMethods} payment options
                    </span>
                  </div>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-casino-gold hover:underline"
                  >
                    Visit casino
                    <Zap className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link to="/" className="text-casino-gold hover:underline">
            Compare all bonuses
          </Link>
        </motion.p>
      </div>
    </div>
  );
}
