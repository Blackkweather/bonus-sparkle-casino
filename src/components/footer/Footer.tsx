import { Link } from 'react-router-dom';
import { Shield, Lock, CheckCircle, AlertTriangle } from 'lucide-react';

const footerSections = [
  {
    title: 'Bonus types',
    links: [
      { to: '/', label: 'Welcome' },
      { to: '/', label: 'No Deposit' },
      { to: '/', label: 'Free Spins' },
      { to: '/', label: 'Cashback' },
    ],
  },
  {
    title: 'Tools',
    links: [
      { to: '/', label: 'Comparator' },
      { to: '/guides', label: 'Calculator' },
      { to: '/reviews', label: 'Reviews' },
      { to: '/how-we-rate', label: 'Ratings' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { to: '/how-we-rate', label: 'How we rate' },
      { to: '/guides', label: 'Guides' },
      { to: '/faq', label: 'FAQ' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/privacy-policy', label: 'Privacy' },
      { to: '/terms-of-service', label: 'Terms' },
      { to: '/cookie-policy', label: 'Cookies' },
      { to: '/affiliate-disclosure', label: 'Disclosure' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-12 md:py-14">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <span className="inline-flex items-center gap-2 text-sm text-gray-400">
            <Shield className="w-4 h-4 text-lightning-gold" />
            SSL secured
          </span>
          <span className="inline-flex items-center gap-2 text-sm text-gray-400">
            <Lock className="w-4 h-4 text-gray-500" />
            Licensed
          </span>
          <span className="inline-flex items-center gap-2 text-sm text-gray-400">
            <CheckCircle className="w-4 h-4 text-lightning-gold" />
            Verified bonuses
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                {section.title}
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex gap-3 p-4 rounded-lg bg-slate-900/80 border border-white/10 mb-8">
          <AlertTriangle className="w-5 h-5 text-lightning-gold shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-white mb-1">
              Responsible gambling
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Gambling can be addictive. Play responsibly. 18+ only. Help: GamCare, BeGambleAware, Gamblers Anonymous.
            </p>
          </div>
        </div>

        <div className="text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} BonusHunt. All rights reserved.</p>
          <p className="mt-1">This site uses affiliate links. We may earn a commission when you sign up.</p>
        </div>
      </div>
    </footer>
  );
}
