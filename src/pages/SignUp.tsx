import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SignUp() {
  return (
    <div className="pt-24 pb-20 min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight font-display">Sign up</h1>
          <p className="text-muted-foreground mt-2">Create an account to save offers and compare</p>
        </div>

        <div className="glass-card p-8 rounded-2xl space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="signup-email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                className="pl-10 bg-background/50 border-border"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="signup-password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="signup-password"
                type="password"
                placeholder="••••••••"
                className="pl-10 bg-background/50 border-border"
              />
            </div>
          </div>
          <Button className="w-full glass-button h-12">
            <UserPlus className="w-4 h-4 mr-2" />
            Create account
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="text-casino-gold hover:underline">Log in</Link>
          </p>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          <Link to="/" className="text-casino-gold hover:underline">Back to home</Link>
        </p>
      </motion.div>
    </div>
  );
}
