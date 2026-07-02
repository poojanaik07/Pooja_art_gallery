import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { Check, Calendar, Landmark, MapPin, ArrowRight, UserCheck } from 'lucide-react';

export const OrderSuccess: React.FC = () => {
  const { orders, navigate } = useApp();

  // Find the latest placed order (or a dummy fallback)
  const latestOrder = orders[0] || {
    id: 'ORD-2026-9481',
    date: new Date().toISOString().split('T')[0],
    total: 14750,
    shippingAddress: {
      fullName: 'Poojanaik',
      address: '12 Luxury Drive, Penthouse B',
      city: 'New York',
      state: 'NY',
      postalCode: '10001'
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-[calc(100vh-80px)] flex items-center justify-center p-4 py-20 transition-colors duration-300 font-sans">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 p-8 sm:p-12 rounded-3xl shadow-2xl text-center flex flex-col items-center relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Animated Check badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2, damping: 15 }}
          className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-6 border border-emerald-200 dark:border-emerald-900/30 shadow-sm"
        >
          <Check className="w-8 h-8 animate-pulse" />
        </motion.div>

        <span className="text-[10px] font-mono tracking-widest text-emerald-600 dark:text-emerald-400 uppercase font-bold mb-1.5">
          Acquisition Secured
        </span>
        <h1 className="font-serif text-3xl font-medium tracking-wide text-neutral-900 dark:text-white mb-2 leading-tight">
          Congratulations on Your Curation
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed max-w-sm mb-8">
          POOJA's board of directors has successfully authorized your acquisition. Your physical COA and fine art crate are registered for white-glove shipping.
        </p>

        {/* Receipt specs */}
        <div className="w-full bg-neutral-50 dark:bg-neutral-850/30 rounded-2xl p-5 border border-neutral-100 dark:border-neutral-800 text-left space-y-3.5 font-mono text-xs mb-8">
          
          <div className="flex justify-between">
            <span className="text-neutral-400">Order Reference ID:</span>
            <span className="font-bold text-neutral-900 dark:text-white select-all">{latestOrder.id}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-neutral-450">Authorized Date:</span>
            <span className="text-neutral-700 dark:text-neutral-300 flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1.5 text-neutral-400" />
              {latestOrder.date}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-neutral-450">Transaction Valuation:</span>
            <span className="font-bold text-amber-600 dark:text-amber-500">${latestOrder.total.toLocaleString()} USD</span>
          </div>

          <div className="pt-2.5 border-t border-neutral-100 dark:border-neutral-800 flex items-start text-[11px] leading-relaxed text-neutral-400 font-sans font-light">
            <MapPin className="w-4 h-4 text-amber-500 mr-2 shrink-0 mt-0.5" />
            <span>
              Crate Dispatch Destination:<br />
              <strong className="font-semibold text-neutral-800 dark:text-neutral-200">{latestOrder.shippingAddress.fullName}</strong><br />
              {latestOrder.shippingAddress.address}, {latestOrder.shippingAddress.city}, {latestOrder.shippingAddress.state} {latestOrder.shippingAddress.postalCode}
            </span>
          </div>

        </div>

        {/* Actions */}
        <div className="w-full flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate('account')}
            className="w-full py-3.5 bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-full cursor-pointer transition-all flex items-center justify-center space-x-2 shadow-md"
            id="success-track-acquisitions-btn"
          >
            <UserCheck className="w-4 h-4" />
            <span>Track Acquisitions</span>
          </button>

          <button
            onClick={() => navigate('gallery')}
            className="w-full py-3.5 border border-neutral-200 dark:border-neutral-800 hover:border-amber-500 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 text-xs font-medium tracking-widest uppercase rounded-full cursor-pointer transition-colors flex items-center justify-center space-x-1"
          >
            <span>Continue Browsing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </motion.div>

    </div>
  );
};
