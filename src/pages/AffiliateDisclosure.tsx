import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function AffiliateDisclosure() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold tracking-tight mb-2 font-display">Affiliate Disclosure</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="glass-card p-8 rounded-2xl space-y-6 text-sm text-muted-foreground">
            <section>
              <h2 className="text-foreground font-semibold mb-2">How we earn money</h2>
              <p>
                BonusHunt is free to use. We may earn a commission when you click a “Claim” or similar
                link and sign up or make a deposit at the casino. This is paid by the casino (or its
                affiliate program), not by you. The bonus you receive and the terms you get are the
                same whether you arrive via our link or directly.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">Does this affect the order of offers?</h2>
              <p>
                No. We do not accept payment to rank one casino above another. The order of bonuses
                is determined by our value score, your filters (e.g. wagering, bonus type), and
                relevance. Our goal is to help you find the best offer for you, not the one that
                pays us the most.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">Transparency</h2>
              <p>
                We believe you deserve to know when a link is commercial. Every link from our site
                to a casino is an affiliate link unless we state otherwise. If you prefer not to
                use affiliate links, you can search for the casino by name and sign up on their
                site directly.
              </p>
            </section>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            <Link to="/" className="text-casino-gold hover:underline">Back to home</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
