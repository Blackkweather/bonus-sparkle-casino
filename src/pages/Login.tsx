import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Login() {
  return (
    <div className="pt-24 pb-20 min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight font-display">Log in</h1>
          <p className="text-muted-foreground mt-2">Save your favourites and compare history</p>
        </div>

        <div className="glass-card p-8 rounded-2xl space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="login-email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                className="pl-10 bg-background/50 border-border"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="login-password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                className="pl-10 bg-background/50 border-border"
              />
            </div>
          </div>
          <Button className="w-full glass-button h-12">
            <LogIn className="w-4 h-4 mr-2" />
            Log in
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Don’t have an account?{' '}
            <Link to="/signup" className="text-casino-gold hover:underline">Sign up</Link>
          </p>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          <Link to="/" className="text-casino-gold hover:underline">Back to home</Link>
        </p>
      </motion.div>
    </div>
  );
}
