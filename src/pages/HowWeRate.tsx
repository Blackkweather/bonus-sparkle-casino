import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Shield, Percent, Clock, CheckCircle } from 'lucide-react';

const criteria = [
  {
    icon: Percent,
    title: 'Wagering requirement',
    description: 'Lower is better. We flag offers above 40x and highlight those at 30x or below.',
  },
  {
    icon: Star,
    title: 'Bonus value',
    description: 'We weigh max bonus amount, percentage, and free spins to score overall value.',
  },
  {
    icon: Shield,
    title: 'Wagering fairness',
    description: 'Game contribution rules, max bet, and time limits. Fair terms score higher.',
  },
  {
    icon: Clock,
    title: 'Time to clear',
    description: 'Estimated days to complete wagering at typical play. Shorter is better.',
  },
];

export default function HowWeRate() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-display">
            How We <span className="gradient-text">Rate</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Our value score (0–100) helps you spot the best offers. Here’s what we consider.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-6">
          {criteria.map((c, i) => (
            <motion.div
              key={c.title}
              className="glass-card p-6 rounded-2xl flex gap-4"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="w-12 h-12 rounded-xl bg-casino-gold/20 flex items-center justify-center shrink-0">
                <c.icon className="w-6 h-6 text-casino-gold" />
              </div>
              <div>
                <h2 className="font-bold text-foreground mb-1">{c.title}</h2>
                <p className="text-sm text-muted-foreground">{c.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-sm text-muted-foreground mb-2 flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4 text-casino-green" />
            We don’t accept payment to rank offers higher. Order is by value and filters you choose.
          </p>
          <Link to="/" className="text-casino-gold hover:underline text-sm">
            Compare bonuses
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
