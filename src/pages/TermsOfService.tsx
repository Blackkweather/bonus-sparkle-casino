import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function TermsOfService() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold tracking-tight mb-2 font-display">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="glass-card p-8 rounded-2xl space-y-6 text-sm text-muted-foreground">
            <section>
              <h2 className="text-foreground font-semibold mb-2">1. Use of the site</h2>
              <p>
                By using BonusHunt you agree to use it only for lawful purposes. You must be of legal
                gambling age in your jurisdiction to view offers and claim at casinos. We provide
                information only; we are not a casino and do not offer gambling.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">2. Accuracy of information</h2>
              <p>
                We strive to keep bonus terms accurate and up to date but cannot guarantee that every
                offer matches the casino’s current terms. Always confirm on the casino’s site before
                claiming. We are not liable for losses arising from reliance on our data.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">3. Affiliate links</h2>
              <p>
                Links to casinos are affiliate links. We may earn a commission when you sign up
                through our links. This does not affect the price you pay. See our{' '}
                <Link to="/affiliate-disclosure" className="text-casino-gold hover:underline">Affiliate Disclosure</Link>.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">4. Changes</h2>
              <p>
                We may update these terms. Continued use of the site after changes constitutes
                acceptance. The “Last updated” date at the top reflects the latest version.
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
