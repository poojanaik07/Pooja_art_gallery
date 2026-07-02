import React from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, X, LogIn, UserPlus } from 'lucide-react';

export const AuthWarningModal: React.FC = () => {
  const { showAuthWarning, setShowAuthWarning, navigate } = useApp();

  const handleAction = (targetPage: 'login' | 'signup') => {
    setShowAuthWarning(false);
    navigate(targetPage);
  };

  return (
    <AnimatePresence>
      {showAuthWarning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAuthWarning(false)}
            className="absolute inset-0 bg-neutral-950/60 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 flex flex-col items-center text-center"
          >
            {/* Close button */}
            <button
              onClick={() => setShowAuthWarning(false)}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-950 dark:hover:text-white rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Icon */}
            <div className="w-14 h-14 bg-amber-50 dark:bg-neutral-950 text-amber-600 dark:text-amber-500 rounded-full flex items-center justify-center mb-5 border border-amber-200/50 dark:border-amber-900/30">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>

            {/* Heading */}
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-neutral-900 dark:text-white mb-2">
              Authentication Required
            </h3>

            {/* Description */}
            <p className="font-sans text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed mb-6">
              Please log in or create an account to purchase this artwork, manage your private collections, or proceed with acquisitions.
            </p>

            {/* Actions */}
            <div className="w-full flex flex-col space-y-2.5">
              <button
                onClick={() => handleAction('login')}
                className="w-full py-3.5 bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 rounded-full cursor-pointer text-xs font-semibold tracking-widest uppercase flex items-center justify-center space-x-2 transition-all shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                <span>Log In to Account</span>
              </button>

              <button
                onClick={() => handleAction('signup')}
                className="w-full py-3.5 border border-neutral-200 dark:border-neutral-700 hover:border-amber-500/50 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 rounded-full cursor-pointer text-xs font-medium tracking-widest uppercase flex items-center justify-center space-x-2 transition-all hover:bg-neutral-50 dark:hover:bg-neutral-800"
              >
                <UserPlus className="w-4 h-4" />
                <span>Register Private Account</span>
              </button>

              <button
                onClick={() => setShowAuthWarning(false)}
                className="w-full py-3 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 text-xs font-medium tracking-widest uppercase transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
