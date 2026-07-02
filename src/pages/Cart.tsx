import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft, ShieldCheck, Truck, HelpCircle } from 'lucide-react';

export const Cart: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    cartSubtotal, 
    cartShipping, 
    cartTotal, 
    navigate 
  } = useApp();

  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-300 pb-20 font-sans">
      
      {/* Page Title */}
      <div className="py-12 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-100 dark:border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white font-medium">
              Acquisition Portfolios
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1">
              Review fine art selections saved to your temporary collection files.
            </p>
          </div>
          <span className="text-xs font-mono text-neutral-450 dark:text-neutral-500 uppercase tracking-widest bg-white dark:bg-neutral-900 px-4 py-2 border border-neutral-150 dark:border-neutral-800 rounded-full shrink-0 self-center">
            Items Reserved ({cart.length})
          </span>
        </div>
      </div>

      {cart.length > 0 ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8" id="shopping-cart-container">
          
          {/* Left Column: Cart Items List */}
          <section className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={item.artwork.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-5 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                id={`cart-item-${item.artwork.id}`}
              >
                {/* Artwork Thumbnail and Info */}
                <div className="flex items-center space-x-4">
                  <div 
                    onClick={() => navigate('artwork-details', item.artwork.id)}
                    className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-neutral-100 dark:border-neutral-800 bg-neutral-50 cursor-pointer"
                  >
                    <img
                      src={item.artwork.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'}
                      alt={item.artwork.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'; }}
                    />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-neutral-400 uppercase">
                      {item.artwork.category} movement
                    </span>
                    <h3 
                      onClick={() => navigate('artwork-details', item.artwork.id)}
                      className="font-serif text-base sm:text-lg font-medium text-neutral-900 dark:text-white cursor-pointer hover:text-amber-600 transition-colors"
                    >
                      {item.artwork.title}
                    </h3>
                    <p className="text-xs text-neutral-500 font-light italic">
                      By {item.artwork.artistName}
                    </p>
                    <p className="text-[10px] text-neutral-400 font-mono mt-1.5 uppercase tracking-wide">
                      Dimensions: {item.artwork.size}
                    </p>
                  </div>
                </div>

                {/* Pricing and Actions Row */}
                <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-neutral-50 pt-4 sm:pt-0 font-mono text-sm">
                  {/* Since artwork is unique, we lock quantity to 1 */}
                  <div className="text-[10px] text-neutral-400 font-sans tracking-wide bg-neutral-50 dark:bg-neutral-850 px-3 py-1.5 rounded-full border border-neutral-150 dark:border-neutral-800 select-none">
                    Original Unique (Qty: 1)
                  </div>

                  <span className="font-semibold text-neutral-900 dark:text-white">
                    ${item.artwork.price.toLocaleString()}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.artwork.id)}
                    className="p-2.5 bg-neutral-50 dark:bg-neutral-850 hover:bg-red-50 hover:text-red-600 text-neutral-400 dark:text-neutral-500 rounded-full transition-colors cursor-pointer border border-neutral-200/40 dark:border-neutral-800/60"
                    title="Remove masterpiece from cart"
                    id={`btn-remove-${item.artwork.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            ))}

            {/* Bottom Actions */}
            <button
              onClick={() => navigate('gallery')}
              className="flex items-center space-x-2 text-xs font-semibold tracking-widest uppercase text-neutral-600 dark:text-neutral-300 hover:text-amber-600 cursor-pointer pt-4"
              id="cart-continue-browsing-btn"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Examining Catalogue</span>
            </button>
          </section>

          {/* Right Column: Order Valuation Summary */}
          <section className="lg:col-span-4" id="cart-valuation-summary">
            <div className="p-6 sm:p-8 bg-neutral-50 dark:bg-neutral-850/20 border border-neutral-150/40 dark:border-neutral-800/40 rounded-3xl space-y-6">
              
              <h4 className="font-serif text-lg font-medium text-neutral-900 dark:text-white">
                Acquisition Summary
              </h4>

              {/* Price Details */}
              <div className="space-y-3.5 border-b border-neutral-100 dark:border-neutral-800 pb-5 font-sans text-xs font-light text-neutral-500 dark:text-neutral-400">
                <div className="flex justify-between">
                  <span>Fine Art Subtotal</span>
                  <span className="font-mono text-neutral-800 dark:text-neutral-200">${cartSubtotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-1">
                    <span>White-Glove Insured Delivery</span>
                    <HelpCircle className="w-3.5 h-3.5 text-neutral-300 dark:text-neutral-600" title="Crated fine-art transportation. Inside setup, insurance bonding included." />
                  </div>
                  <span className="font-mono text-neutral-800 dark:text-neutral-200">${cartShipping.toLocaleString()}</span>
                </div>
              </div>

              {/* Total Price */}
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-mono text-neutral-900 dark:text-white uppercase font-semibold">Total Valuation</span>
                <span className="font-mono text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-500">
                  ${cartTotal.toLocaleString()}
                </span>
              </div>

              {/* Guarantees */}
              <div className="p-4 bg-white dark:bg-neutral-950/40 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-3 font-sans text-[11px] text-neutral-400 leading-relaxed font-light">
                <div className="flex items-start space-x-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Physical COA (Certificate of Authenticity) and wax gallery seals will be included.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Truck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Crated fully bonded courier. Air-conditioned shipping cabin coordinates.</span>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={() => navigate('checkout')}
                className="w-full py-4 bg-neutral-950 hover:bg-neutral-850 dark:bg-white dark:hover:bg-neutral-50 text-white dark:text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-full shadow-lg transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                id="cart-proceed-checkout-btn"
              >
                <span>Initiate Acquisition</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          </section>

        </div>
      ) : (
        /* Empty Cart State */
        <div className="max-w-md mx-auto px-4 py-24 text-center flex flex-col items-center justify-center" id="empty-cart-state">
          <div className="w-16 h-16 bg-neutral-50 dark:bg-neutral-950 text-neutral-300 dark:text-neutral-700 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="w-8 h-8" />
          </div>
          
          <h2 className="font-serif text-xl sm:text-2xl font-medium text-neutral-900 dark:text-white mb-2">
            Selection Files are Empty
          </h2>
          
          <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed mb-8">
            You do not hold any reserved masterpieces in your current browser cache session. Browse the Winter Curation catalogue.
          </p>

          <button
            onClick={() => navigate('gallery')}
            className="px-8 py-3.5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-full cursor-pointer hover:opacity-90 transition-opacity flex items-center justify-center space-x-1.5 shadow-sm"
          >
            <span>Browse Exhibition Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};
