import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CookiePolicy() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold tracking-tight mb-2 font-display">Cookie Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="glass-card p-8 rounded-2xl space-y-6 text-sm text-muted-foreground">
            <section>
              <h2 className="text-foreground font-semibold mb-2">What are cookies?</h2>
              <p>
                Cookies are small text files stored on your device when you visit a website. They help
                the site remember preferences, keep you signed in, and analyse traffic.
              </p>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">Cookies we use</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong className="text-foreground">Essential:</strong> Required for the site to function (e.g. security, load balancing).</li>
                <li><strong className="text-foreground">Preferences:</strong> Remember your settings (e.g. filters, theme).</li>
                <li><strong className="text-foreground">Analytics:</strong> Anonymised data on how the site is used so we can improve it.</li>
              </ul>
            </section>
            <section>
              <h2 className="text-foreground font-semibold mb-2">Managing cookies</h2>
              <p>
                You can block or delete cookies in your browser settings. Blocking essential cookies
                may affect how the site works. See your browser’s help for how to manage cookies.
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
