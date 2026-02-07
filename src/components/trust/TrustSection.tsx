import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Clock, Eye, Database, CheckCircle, RefreshCw } from 'lucide-react';

const metrics = [
  { icon: Shield, value: '100%', label: 'Verified casinos' },
  { icon: Clock, value: '2h', label: 'Update frequency' },
  { icon: Eye, value: '0', label: 'Hidden terms' },
  { icon: Database, value: '1,247', label: 'Active bonuses' },
];

export function TrustSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-16 md:py-20 border-t border-white/10 bg-slate-950/50">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Why compare here
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Verified data, clear terms, no hidden catches. One click to the casino — you stay in control.
          </p>
          <a
            href="#bonus-grid"
            className="inline-block mt-4 px-5 py-2.5 rounded-xl font-semibold text-sm bg-white/10 text-white border border-white/20 hover:bg-white/15 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('bonus-grid')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Back to bonuses
          </a>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {metrics.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-slate-900/80 p-5 text-center"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-lightning-gold" />
              </div>
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="text-xs text-gray-400 mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 rounded-xl border border-white/10 bg-slate-900/80 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
            <RefreshCw className="w-6 h-6 text-lightning-gold" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-semibold text-white mb-1">Continuous verification</h3>
            <p className="text-sm text-gray-400">
              We cross-check bonus terms from casino sources every 2 hours. Featured offers are manually verified.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-3 text-xs text-gray-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-jackpot-green" />
                License check
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-jackpot-green" />
                Terms accuracy
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-jackpot-green" />
                Wagering calc
              </span>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-jackpot-green animate-pulse" />
            <span className="text-xs font-medium text-white">Live</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
