import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ShippingAddress } from '../types';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowLeft, Truck, Landmark, CreditCard, ChevronRight, AlertCircle } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { 
    user, 
    cart, 
    cartSubtotal, 
    cartShipping, 
    cartTotal, 
    placeOrder, 
    navigate 
  } = useApp();

  // Redirect to login if user gets here unauthenticated, or redirect to gallery if cart is empty
  useEffect(() => {
    if (!user) {
      navigate('login');
    } else if (cart.length === 0) {
      navigate('gallery');
    }
  }, [user, cart]);

  if (!user || cart.length === 0) return null;

  // Form local state (prefilled from Context)
  const [shippingForm, setShippingForm] = useState<ShippingAddress>(() => {
    return user.shippingAddress && user.shippingAddress.address ? user.shippingAddress : {
      fullName: user.fullName,
      email: user.email,
      phone: '',
      address: '',
      city: '',
      state: '',
      postalCode: ''
    };
  });

  // Local payment states
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handlePlaceOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const { fullName, email, phone, address, city, state, postalCode } = shippingForm;
    if (!fullName || !email || !phone || !address || !city || !state || !postalCode) {
      setFormError('Please complete all recipient shipping coordinate fields.');
      return;
    }

    if (paymentMethod === 'card') {
      if (!cardNumber || !cardExpiry || !cardCvv) {
        setFormError('Please provide your luxury card payment parameters.');
        return;
      }
    }

    setIsLoading(true);

    try {
      await placeOrder(shippingForm, paymentMethod);
    } catch {
      setFormError('Failed to place order. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-300 pb-20 font-sans">
      
      {/* Title */}
      <div className="py-12 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-100 dark:border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white font-medium">
              Acquisition Dispatch
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1">
              Verify your delivery address coordinates and authenticate your private transaction.
            </p>
          </div>
          <button
            onClick={() => navigate('cart')}
            className="flex items-center space-x-1 text-xs font-semibold tracking-wider uppercase text-neutral-400 hover:text-amber-600 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side Column: Forms */}
        <form onSubmit={handlePlaceOrderSubmit} className="lg:col-span-8 space-y-8" id="checkout-submission-form">
          
          {/* Validation Errors banner */}
          {formError && (
            <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-xs rounded-2xl border border-red-200 dark:border-red-900 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* SECTION 1: SHIPPING INFORMATION */}
          <section className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="font-serif text-lg font-medium text-neutral-900 dark:text-white flex items-center">
              <span className="w-6 h-6 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-900 text-xs font-mono font-bold flex items-center justify-center mr-3">1</span>
              Collector Delivery Coordinates
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={shippingForm.fullName}
                  onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Email Coordinates</label>
                <input
                  type="email"
                  required
                  value={shippingForm.email}
                  onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Contact Phone</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +1 (555) 012-3456"
                  value={shippingForm.phone}
                  onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Street Address & Penthouse</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 742 Evergreen Terrace, Penthouse A"
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">City</label>
                <input
                  type="text"
                  required
                  value={shippingForm.city}
                  onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">State / Region</label>
                <input
                  type="text"
                  required
                  value={shippingForm.state}
                  onChange={(e) => setShippingForm({ ...shippingForm, state: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Postal Code</label>
                <input
                  type="text"
                  required
                  value={shippingForm.postalCode}
                  onChange={(e) => setShippingForm({ ...shippingForm, postalCode: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                />
              </div>
            </div>
          </section>

          {/* SECTION 2: PAYMENT METHOD */}
          <section className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="font-serif text-lg font-medium text-neutral-900 dark:text-white flex items-center">
              <span className="w-6 h-6 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-900 text-xs font-mono font-bold flex items-center justify-center mr-3">2</span>
              Atelier Transaction Authorization
            </h3>

            {/* Payment selection blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'card' as const, label: 'Credit Card', icon: CreditCard },
                { id: 'upi' as const, label: 'UPI Portal', icon: ShieldCheck },
                { id: 'netbanking' as const, label: 'Bank Wire', icon: Landmark }
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setPaymentMethod(m.id);
                      setFormError('');
                    }}
                    className={`p-4 border rounded-2xl flex flex-col items-center text-center cursor-pointer transition-all ${
                      paymentMethod === m.id
                        ? 'border-amber-500 bg-amber-500/5 text-amber-700 dark:text-amber-400 font-semibold'
                        : 'border-neutral-150 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-850 text-neutral-600'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-2 shrink-0" />
                    <span className="text-[10px] font-mono uppercase tracking-wider">{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Payment Fields conditional render */}
            {paymentMethod === 'card' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 pt-3 border-t border-neutral-50 dark:border-neutral-800 overflow-hidden"
              >
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Card Number Coordinates</label>
                  <input
                    type="text"
                    required
                    placeholder="4111 2222 3333 4444"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/[^\d ]/g, ''))}
                    className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Expiration Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Security Code (CVV)</label>
                    <input
                      type="password"
                      required
                      placeholder="•••"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {paymentMethod === 'upi' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="pt-3 border-t border-neutral-50 dark:border-neutral-800 text-center py-4 overflow-hidden"
              >
                <p className="text-xs text-neutral-400">Please provide your Virtual Payment Address (VPA/UPI ID):</p>
                <input
                  type="text"
                  placeholder="e.g. collector@bank"
                  required
                  className="mt-3 w-full max-w-xs mx-auto px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white text-center"
                />
              </motion.div>
            )}

            {paymentMethod === 'netbanking' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="pt-3 border-t border-neutral-50 dark:border-neutral-800 text-center py-4 overflow-hidden"
              >
                <p className="text-xs text-neutral-400">Private wire instructions and routing numbers will be transmitted immediately upon placement.</p>
              </motion.div>
            )}

          </section>

        </form>

        {/* Right Side Column: Invoice Sum & Submission Trigger */}
        <div className="lg:col-span-4" id="checkout-sidebar-summary">
          <div className="p-6 sm:p-8 bg-neutral-50 dark:bg-neutral-850/20 border border-neutral-150/40 dark:border-neutral-800/40 rounded-3xl space-y-6 sticky top-24">
            
            <h4 className="font-serif text-lg font-medium text-neutral-900 dark:text-white">
              Invoice Statement
            </h4>

            {/* List items briefly */}
            <div className="max-h-40 overflow-y-auto space-y-3.5 border-b border-neutral-100 dark:border-neutral-850 pb-5">
              {cart.map((item) => (
                <div key={item.artwork.id} className="flex items-center justify-between gap-4 text-xs font-light">
                  <div className="flex items-center space-x-3 truncate">
                    <img
                      src={item.artwork.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'}
                      alt={item.artwork.title}
                      className="w-10 h-12 rounded-md object-cover bg-neutral-100 shrink-0"
                      onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'; }}
                    />
                    <div className="truncate">
                      <p className="font-serif font-medium text-neutral-900 dark:text-white truncate">{item.artwork.title}</p>
                      <p className="text-[10px] text-neutral-400 font-mono truncate">By {item.artwork.artistName}</p>
                    </div>
                  </div>
                  <span className="font-mono text-neutral-700 dark:text-neutral-300 shrink-0">${item.artwork.price.toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Pricing math */}
            <div className="space-y-3 border-b border-neutral-100 dark:border-neutral-850 pb-5 font-sans text-xs font-light text-neutral-500 dark:text-neutral-400">
              <div className="flex justify-between">
                <span>Catalogue Subtotal</span>
                <span className="font-mono text-neutral-800 dark:text-neutral-200">${cartSubtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Fully Insured Freight</span>
                <span className="font-mono text-neutral-800 dark:text-neutral-200">${cartShipping.toLocaleString()}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-mono text-neutral-900 dark:text-white uppercase font-semibold">Aggregate Invoice</span>
              <span className="font-mono text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-500">
                ${cartTotal.toLocaleString()}
              </span>
            </div>

            {/* Placement CTA submit trigger */}
            <button
              onClick={(e) => {
                const btn = document.getElementById('checkout-submit-trigger');
                if (btn) btn.click();
              }}
              disabled={isLoading}
              className="w-full py-4 bg-neutral-950 hover:bg-neutral-850 dark:bg-white dark:hover:bg-neutral-50 text-white dark:text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-full shadow-lg transition-colors flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-neutral-400 dark:border-neutral-600 border-t-white dark:border-t-neutral-900 rounded-full animate-spin" />
              ) : (
                <>
                  <span>Place Acquisition Order</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Hidden form trigger to maintain form action standard */}
            <button id="checkout-submit-trigger" type="submit" form="checkout-submission-form" className="hidden" />

            <div className="text-center">
              <span className="text-[10px] font-mono text-neutral-450 dark:text-neutral-500 uppercase tracking-widest flex items-center justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 mr-1.5" />
                Vault Secured SSL Encryption
              </span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
