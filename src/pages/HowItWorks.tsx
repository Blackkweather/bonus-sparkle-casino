import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Search,
  Shield,
  Calculator,
  ExternalLink,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  {
    icon: Search,
    title: 'Compare offers',
    description:
      'Browse verified casino bonuses in one place. Filter by bonus type, wagering, min deposit, and payment methods.',
  },
  {
    icon: Shield,
    title: 'We verify the terms',
    description:
      'Our team checks bonus terms against casino sources every 2 hours. No outdated or misleading offers.',
  },
  {
    icon: Calculator,
    title: 'Use the wagering calculator',
    description:
      'Enter your deposit and see exactly how much you need to wager and how long it takes to clear—before you sign up.',
  },
  {
    icon: ExternalLink,
    title: 'Claim at the casino',
    description:
      'Click Claim to go to the casino. You sign up there; we never store your data. We may earn a commission at no extra cost to you.',
  },
];

export default function HowItWorks() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-display">
            How It <span className="gradient-text">Works</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            We compare casino bonuses so you don't have to. Transparent terms, one place.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              className="glass-card p-8 rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-casino-purple/20 to-casino-gold/20 flex items-center justify-center mb-6">
                <step.icon className="w-7 h-7 text-casino-gold" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">{step.title}</h2>
              <p className="text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-muted-foreground mb-4 flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4 text-casino-green" />
            No account needed to compare. Create one only at the casino when you claim.
          </p>
          <Button asChild className="glass-button">
            <Link to="/">
              Compare bonuses now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
