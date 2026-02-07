import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { to: '/', label: 'Compare' },
  { to: '/casinos', label: 'Casinos' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/guides', label: 'Guides' },
  { to: '/how-it-works', label: 'How it works' },
];

export function ProfessionalNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setIsMobileMenuOpen(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-200',
        isScrolled
          ? 'bg-background/95 border-b border-border backdrop-blur-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-sm font-bold text-background">B</span>
            </div>
            <span className="font-bold text-lg text-foreground tracking-tight">
              Bonus<span className="text-accent">Hunt</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map(({ to, label }) => {
              const isHome = to === '/';
              const isActive =
                location.pathname === to || (isHome && location.pathname === '/');
              return (
                <Link
                  key={to}
                  to={isHome ? '/#bonus-grid' : to}
                  className={cn(
                    'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'text-foreground bg-muted'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link to="/login">
                <LogIn className="w-4 h-4 mr-1.5" />
                Log in
              </Link>
            </Button>
            <Button size="sm" className="hidden sm:flex glass-button h-9" asChild>
              <Link to="/signup">
                <User className="w-4 h-4 mr-1.5" />
                Sign up
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-9 w-9"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-border"
            >
              <div className="py-3 space-y-0.5">
                {navLinks.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className={cn(
                      'flex px-4 py-2.5 rounded-md text-sm font-medium',
                      location.pathname === to
                        ? 'text-foreground bg-muted'
                        : 'text-muted-foreground hover:bg-muted/50'
                    )}
                    onClick={closeMobile}
                  >
                    {label}
                  </Link>
                ))}
                <div className="flex gap-2 pt-2 px-4">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <Link to="/login" onClick={closeMobile}>
                      Log in
                    </Link>
                  </Button>
                  <Button size="sm" className="flex-1 glass-button" asChild>
                    <Link to="/signup" onClick={closeMobile}>
                      Sign up
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
