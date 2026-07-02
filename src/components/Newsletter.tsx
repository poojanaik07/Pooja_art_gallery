import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Check, ShieldCheck } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API registration call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail('');
    }, 1200);
  };

  return (
    <section className="py-24 bg-neutral-50 dark:bg-neutral-950 transition-colors border-y border-neutral-100 dark:border-neutral-900" id="newsletter-section">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="w-12 h-12 bg-amber-50 dark:bg-neutral-900 text-amber-700 dark:text-amber-500 rounded-full flex items-center justify-center mb-6">
            <Mail className="w-5 h-5" />
          </div>

          <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-neutral-900 dark:text-white mb-4">
            Atelier Invitations & Catalogues
          </h2>
          
          <p className="font-sans text-xs md:text-sm text-neutral-500 dark:text-neutral-400 max-w-lg mb-8 leading-relaxed font-light">
            Subscribe to receive priority notifications for new seasonal curations, exclusive artist profiles, and VIP invitations to private viewings.
          </p>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="w-full max-w-md flex flex-col sm:flex-row items-center gap-3"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your private email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="w-full px-5 py-3.5 text-xs tracking-wider bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full text-neutral-900 dark:text-white focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all font-light placeholder-neutral-400"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-3.5 text-[11px] tracking-widest uppercase font-semibold bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 rounded-full cursor-pointer transition-all shrink-0 flex items-center justify-center shadow-sm disabled:opacity-50"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-neutral-400 dark:border-neutral-600 border-t-white dark:border-t-neutral-900 rounded-full animate-spin"></span>
                  ) : (
                    'Request Access'
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800 rounded-2xl flex flex-col items-center max-w-sm shadow-md"
              >
                <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-4 animate-bounce">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-medium text-neutral-900 dark:text-white mb-1.5 uppercase tracking-widest">
                  Admission Requested
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center font-light leading-relaxed">
                  We have registered your details in our exclusive mailing list. Expect private catalogues shortly.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center space-x-2 text-[10px] text-neutral-400 dark:text-neutral-600 mt-6 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600/60" />
            <span>Strict privacy. No third-party syndication. Opt-out at any time.</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
