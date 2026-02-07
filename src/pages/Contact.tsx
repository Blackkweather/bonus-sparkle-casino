import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function Contact() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-display">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Found an error or have a question? We’ll get back to you as soon as we can.
          </p>
        </motion.div>

        <motion.div
          className="glass-card p-8 rounded-2xl"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <form className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="bg-background/50 border-border"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="e.g. Incorrect bonus terms"
                className="bg-background/50 border-border"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Describe your question or the error you found..."
                rows={5}
                className="bg-background/50 border-border resize-none"
              />
            </div>
            <Button type="submit" className="w-full glass-button h-12">
              <Send className="w-4 h-4 mr-2" />
              Send message
            </Button>
          </form>
        </motion.div>

        <motion.div
          className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            support@bonushunt.example
          </span>
          <span className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Response within 48 hours
          </span>
        </motion.div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          <Link to="/" className="text-casino-gold hover:underline">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
