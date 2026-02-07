'use client';

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { to: '/', label: 'Compare' },
  { to: '/casinos', label: 'Casinos' },
  { to: '/how-it-works', label: 'Calculator' },
  { to: '/guides', label: 'Blog' },
];

export function VoltNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link to="/" className="flex items-center gap-2 group">
            <motion.span
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="flex items-center gap-1.5 text-2xl md:text-3xl font-bold font-display"
            >
              <Zap className="w-7 h-7 md:w-8 md:h-8 text-lightning-gold" />
              <span className="bg-gradient-to-r from-electric-purple via-lightning-gold to-electric-purple bg-clip-text text-transparent">VOLT</span>
            </motion.span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => {
              const isActive =
                location.pathname === to || (to === '/' && location.pathname === '/');
              return (
                <Link
                  key={to}
                  to={to === '/' ? '/#bonus-grid' : to}
                  className="relative group text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  {label}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-electric-purple to-lightning-gold rounded-full"
                    initial={false}
                    animate={{ width: isActive ? '100%' : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-electric-purple to-lightning-gold group-hover:w-full transition-all duration-300 rounded-full" />
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="text-gray-300 hover:text-white hover:bg-white/5 hidden sm:inline-flex"
              asChild
            >
              <Link to="/login">Login</Link>
            </Button>
            <Button className="shimmer-button hidden sm:inline-flex" asChild>
              <Link to="/signup">Sign Up</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-10 w-10 text-gray-300 hover:text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.span key="x" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <X className="w-5 h-5" />
                  </motion.span>
                ) : (
                  <motion.span key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <Menu className="w-5 h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-white/10"
            >
              <div className="py-4 space-y-1">
                {navLinks.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to === '/' ? '/#bonus-grid' : to}
                    className={cn(
                      'block px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      location.pathname === to
                        ? 'text-white bg-white/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    )}
                    onClick={closeMobile}
                  >
                    {label}
                  </Link>
                ))}
                <div className="flex gap-2 pt-3 px-4 border-t border-white/10">
                  <Button variant="outline" size="sm" className="flex-1 border-white/20 text-gray-300" asChild>
                    <Link to="/login" onClick={closeMobile}>Login</Link>
                  </Button>
                  <Button size="sm" className="flex-1 shimmer-button" asChild>
                    <Link to="/signup" onClick={closeMobile}>Sign Up</Link>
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
