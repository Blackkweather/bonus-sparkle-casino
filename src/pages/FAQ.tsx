import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    q: 'Do I need an account to compare bonuses?',
    a: 'No. You can browse and filter all offers without signing up. You only create an account at the casino when you click Claim.',
  },
  {
    q: 'What is wagering (playthrough)?',
    a: 'Wagering is the amount you must bet before you can withdraw bonus winnings. For example, 30x on a $100 bonus means you need to place $3,000 in bets. Use our calculator on each offer to see the exact amount and estimated time.',
  },
  {
    q: 'Are these offers up to date?',
    a: 'We refresh bonus data every 2 hours from casino sources and manually verify featured offers. Always check the casino’s own terms before claiming.',
  },
  {
    q: 'Do you get paid for listing casinos?',
    a: 'We may earn a commission when you sign up through our links, at no extra cost to you. This does not affect the order of results—we rank by value and your filters. See our Affiliate Disclosure for details.',
  },
  {
    q: 'Can I claim more than one bonus?',
    a: 'Usually no. Welcome and no-deposit offers are typically one per person per casino. Reload and cashback offers may be repeatable. Check each casino’s terms.',
  },
  {
    q: 'What if the bonus terms change?',
    a: 'Casinos can change offers. We update our data regularly, but the casino’s site is the final source. If you spot an error, contact us.',
  },
];

export default function FAQ() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-display">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Quick answers about our comparator and casino bonuses.
          </p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass-card rounded-xl border-none px-4 data-[state=open]:ring-2 data-[state=open]:ring-casino-gold/30"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline hover:text-casino-gold">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.p
          className="text-center text-sm text-muted-foreground mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link to="/contact" className="text-casino-gold hover:underline">
            Contact us
          </Link>
          {' · '}
          <Link to="/" className="text-casino-gold hover:underline">
            Compare bonuses
          </Link>
        </motion.p>
      </div>
    </div>
  );
}
