import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Percent, Gift, Shield, Calculator } from 'lucide-react';

const guides = [
  {
    icon: Percent,
    title: 'Understanding wagering requirements',
    description:
      'Wagering (playthrough) is how much you must bet before withdrawing bonus winnings. We explain 1x to 50x and how to use our calculator.',
    slug: 'wagering',
  },
  {
    icon: Gift,
    title: 'Types of casino bonuses',
    description:
      'Welcome bonuses, no deposit, free spins, reloads, and cashback—what each one means and how to pick the right offer.',
    slug: 'bonus-types',
  },
  {
    icon: Shield,
    title: 'How we verify bonuses',
    description:
      'Our process for checking terms against casino sources and why we don’t list offers we can’t verify.',
    slug: 'verification',
  },
  {
    icon: Calculator,
    title: 'Using the wagering calculator',
    description:
      'Step-by-step: enter your deposit, see total wagering and estimated time to clear, and spot high-risk terms.',
    slug: 'calculator',
  },
];

export default function Guides() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-display">
            Bonus <span className="gradient-text">Guides</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Learn how bonuses work and how to use our tools so you can claim with confidence.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {guides.map((guide, i) => (
            <motion.div
              key={guide.slug}
              className="glass-card p-6 rounded-2xl"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-casino-purple/20 flex items-center justify-center shrink-0">
                  <guide.icon className="w-6 h-6 text-casino-purple" />
                </div>
                <div>
                  <h2 className="font-bold text-foreground text-lg mb-2">{guide.title}</h2>
                  <p className="text-sm text-muted-foreground">{guide.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link to="/" className="text-casino-gold hover:underline">
            Compare bonuses
          </Link>
        </motion.p>
      </div>
    </div>
  );
}
