import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold tracking-tight mb-2 font-display">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="glass-card p-8 rounded-2xl space-y-6 text-sm text-muted-foreground">
            <section>
              <h2 className="text-foreground font-semibold mb-2">1. Information we collect</h2>
              <p>
                We collect information you provide when contacting us (e.g. email, message content).
                When you use our site we may collect anonymised usage data (e.g. pages viewed, device type)
                to improve the service. We do not collect account or payment details—those are handled by
                the casinos you sign up with.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">2. How we use it</h2>
              <p>
                We use your contact details to respond to enquiries. We use usage data to fix bugs,
                improve layout, and understand which offers are most used. We do not sell your data to
                third parties.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">3. Cookies</h2>
              <p>
                We use essential cookies to run the site and optional ones for preferences and analytics.
                See our <Link to="/cookie-policy" className="text-casino-gold hover:underline">Cookie Policy</Link> for details.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">4. Your rights</h2>
              <p>
                You can ask us what data we hold about you, request correction or deletion, or withdraw
                consent where applicable. Contact us at the address in our Contact page.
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
