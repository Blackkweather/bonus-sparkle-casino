import { Shield, Lock, CheckCircle, AlertTriangle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-16 border-t border-border bg-card/50">
      <div className="container mx-auto px-4">
        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="glass-card px-6 py-3 flex items-center gap-3">
            <Shield className="w-6 h-6 text-casino-green" />
            <span className="text-sm font-medium text-foreground">SSL Secured</span>
          </div>
          <div className="glass-card px-6 py-3 flex items-center gap-3">
            <Lock className="w-6 h-6 text-casino-purple" />
            <span className="text-sm font-medium text-foreground">Licensed Casinos</span>
          </div>
          <div className="glass-card px-6 py-3 flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-casino-gold" />
            <span className="text-sm font-medium text-foreground">Verified Bonuses</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-foreground mb-4">Bonus Types</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer transition-colors">Welcome Bonuses</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">No Deposit</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Free Spins</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Cashback</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer transition-colors">Bonus Comparator</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Wagering Calculator</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Casino Reviews</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Expert Ratings</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer transition-colors">How We Rate</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Bonus Guide</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">FAQ</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Cookie Policy</li>
              <li className="hover:text-foreground cursor-pointer transition-colors">Affiliate Disclosure</li>
            </ul>
          </div>
        </div>

        {/* Responsible Gambling */}
        <div className="glass-card p-6 mb-8">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-casino-gold shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-foreground mb-2">Responsible Gambling</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Gambling can be addictive. Please play responsibly and only bet what you can afford to lose. 
                If you think you may have a gambling problem, please seek help from organizations like 
                GamCare, BeGambleAware, or Gamblers Anonymous. Must be 18+ (or legal gambling age in your jurisdiction) to participate.
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">18+</span>
                <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">BeGambleAware</span>
                <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">GamCare</span>
                <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">Gamblers Anonymous</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-muted-foreground">
          <p className="mb-2">
            © {new Date().getFullYear()} Casino Bonus Comparator. All rights reserved.
          </p>
          <p className="text-xs">
            This website contains affiliate links. We may receive compensation when you sign up through our links.
          </p>
        </div>
      </div>
    </footer>
  );
}
