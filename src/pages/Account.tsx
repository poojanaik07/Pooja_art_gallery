import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { ShippingAddress } from '../types';
import { 
  User as UserIcon, 
  MapPin, 
  ShoppingBag, 
  Settings as SettingsIcon, 
  CheckCircle2, 
  Clock, 
  Truck, 
  LogOut, 
  Edit3, 
  ShieldCheck 
} from 'lucide-react';

export const Account: React.FC = () => {
  const { user, orders, updateShippingAddress, logout, navigate } = useApp();

  // If user somehow gets here logged out, redirect them
  React.useEffect(() => {
    if (!user) {
      navigate('login');
    }
  }, [user]);

  if (!user) return null;

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'address' | 'settings'>('orders');

  // Address form local state
  const [addressEditing, setAddressEditing] = useState(false);
  const [addressForm, setAddressForm] = useState<ShippingAddress>(() => {
    return user.shippingAddress || {
      fullName: user.fullName,
      email: user.email,
      phone: '',
      address: '',
      city: '',
      state: '',
      postalCode: ''
    };
  });
  const [addressSavedStatus, setAddressSavedStatus] = useState(false);

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateShippingAddress(addressForm);
      setAddressEditing(false);
      setAddressSavedStatus(true);
      setTimeout(() => setAddressSavedStatus(false), 3000);
    } catch {
      // Address save failed silently; user can retry
    }
  };

  const tabs = [
    { id: 'orders' as const, label: 'My Acquisitions', icon: ShoppingBag },
    { id: 'profile' as const, label: 'Profile Details', icon: UserIcon },
    { id: 'address' as const, label: 'Saved Address', icon: MapPin },
    { id: 'settings' as const, label: 'Configurations', icon: SettingsIcon },
  ];

  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-300 pb-20 font-sans">
      
      {/* Account Header Banner */}
      <div className="py-14 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-100 dark:border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-amber-50 dark:bg-neutral-900 text-amber-600 dark:text-amber-500 flex items-center justify-center border border-amber-200/50 dark:border-amber-800 shadow-sm text-2xl font-serif">
              {user.fullName.charAt(0)}
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 font-semibold">
                Resident Fine Collector
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-medium text-neutral-900 dark:text-white">
                {user.fullName}
              </h1>
            </div>
          </div>

          <button
            onClick={logout}
            className="px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/20 dark:text-red-400 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center space-x-1.5 transition-colors cursor-pointer"
            id="account-logout-btn"
          >
            <LogOut className="w-4 h-4" />
            <span>Leave Portal</span>
          </button>
        </div>
      </div>

      {/* Main Panel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8" id="account-dashboard-grid">
        
        {/* Navigation Sidebar */}
        <nav className="lg:col-span-3 flex flex-col space-y-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-3 text-xs tracking-widest uppercase px-5 py-4 rounded-full text-left transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-semibold shadow-md'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-850 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Content Panel with Framer Motion fade-ins */}
        <main className="lg:col-span-9 bg-neutral-50/50 dark:bg-neutral-850/10 p-6 sm:p-8 rounded-3xl border border-neutral-150/40 dark:border-neutral-800/40 min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {/* 1. MY ACQUISITIONS TAB */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
                id="tab-acquisitions"
              >
                <div>
                  <h2 className="font-serif text-xl font-medium text-neutral-900 dark:text-white">
                    Acquisition Catalog History
                  </h2>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500 font-light mt-1">
                    Trace and verify all of your acquired canvas masterpieces and private viewing deliveries.
                  </p>
                </div>

                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-6 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-2xl shadow-sm space-y-4"
                      >
                        {/* Order Meta Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-50 dark:border-neutral-800 pb-4">
                          <div className="space-y-1">
                            <p className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-semibold">
                              Acquisition Ref
                            </p>
                            <p className="text-xs font-mono font-bold text-neutral-900 dark:text-white">
                              {ord.id}
                            </p>
                          </div>

                          <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-6 text-xs font-mono">
                            <div>
                              <p className="text-[9px] text-neutral-450 uppercase">Date</p>
                              <p className="font-bold text-neutral-700 dark:text-neutral-300">{ord.date}</p>
                            </div>
                            <div>
                              <p className="text-[9px] text-neutral-450 uppercase">Total Valuation</p>
                              <p className="font-bold text-amber-600 dark:text-amber-500">${ord.total.toLocaleString()}</p>
                            </div>
                          </div>

                          {/* Status Badge */}
                          <span className={`inline-flex items-center px-3 py-1 text-[9px] font-mono uppercase tracking-widest rounded-full font-semibold ${
                            ord.status === 'Delivered'
                              ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200/30'
                              : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border border-amber-200/30 animate-pulse'
                          }`}>
                            {ord.status === 'Delivered' ? (
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            ) : (
                              <Truck className="w-3.5 h-3.5 mr-1" />
                            )}
                            {ord.status}
                          </span>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-3">
                          {ord.items.map((item, idx) => (
                            <div key={idx} className="flex items-center space-x-4">
                              <img
                                src={item.artwork.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'}
                                alt={item.artwork.title}
                                className="w-12 h-16 rounded-lg object-cover bg-neutral-100 border border-neutral-200"
                                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'; }}
                              />
                              <div>
                                <h4 className="font-serif text-sm font-medium text-neutral-900 dark:text-white">
                                  {item.artwork.title}
                                </h4>
                                <p className="text-[10px] text-neutral-400 font-mono">
                                  By {item.artwork.artistName}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Shipping Destination summary */}
                        <p className="text-[10px] font-mono text-neutral-450 dark:text-neutral-500 pt-2 border-t border-neutral-50 dark:border-neutral-800">
                          Destination Address: {ord.shippingAddress.address}, {ord.shippingAddress.city}, {ord.shippingAddress.state} {ord.shippingAddress.postalCode}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center border border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-neutral-300 dark:text-neutral-700 mb-2" />
                    <p className="text-xs font-mono text-neutral-400 dark:text-neutral-500">No pieces have been acquired yet.</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* 2. PROFILE DETAILS TAB */}
            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
                id="tab-profile"
              >
                <div>
                  <h2 className="font-serif text-xl font-medium text-neutral-900 dark:text-white">
                    Private Credentials
                  </h2>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500 font-light mt-1">
                    Your personal identification metadata and digital authentication key status.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-2xl p-6 shadow-xs font-mono text-xs">
                  <div>
                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-semibold mb-1">Full Name</p>
                    <p className="text-sm font-sans font-medium text-neutral-900 dark:text-white">{user.fullName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-semibold mb-1">Email Coordinates</p>
                    <p className="text-sm font-sans font-medium text-neutral-900 dark:text-white">{user.email}</p>
                  </div>
                  <div className="mt-4">
                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-semibold mb-1">Account Standing</p>
                    <p className="text-sm font-sans font-medium text-emerald-600 dark:text-emerald-400 flex items-center">
                      <ShieldCheck className="w-4 h-4 mr-1.5 shrink-0" />
                      Verified VIP Collector
                    </p>
                  </div>
                  <div className="mt-4">
                    <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-semibold mb-1">Registration Date</p>
                    <p className="text-sm font-sans font-medium text-neutral-500 dark:text-neutral-400">July 01, 2026</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. SAVED SHIPPING ADDRESS TAB */}
            {activeTab === 'address' && (
              <motion.div
                key="address"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
                id="tab-address"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-xl font-medium text-neutral-900 dark:text-white">
                      Saved Shipping Coordinates
                    </h2>
                    <p className="text-xs text-neutral-400 dark:text-neutral-500 font-light mt-1">
                      Manage your default delivery location for physical crated shipping.
                    </p>
                  </div>
                  
                  {!addressEditing && (
                    <button
                      onClick={() => setAddressEditing(true)}
                      className="px-4 py-2 border border-neutral-200 dark:border-neutral-800 hover:border-amber-500 hover:text-amber-600 rounded-full text-xs font-mono font-medium tracking-widest uppercase flex items-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {addressSavedStatus && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 text-xs rounded-xl text-center font-mono"
                    >
                      Coordinates successfully updated & verified!
                    </motion.div>
                  )}
                </AnimatePresence>

                {addressEditing ? (
                  <form onSubmit={handleAddressSubmit} className="space-y-4 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 p-6 rounded-2xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Full Recipient Name</label>
                        <input
                          type="text"
                          required
                          value={addressForm.fullName}
                          onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Phone Coordinate</label>
                        <input
                          type="text"
                          required
                          value={addressForm.phone}
                          onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Street Address & Penthouse No.</label>
                      <input
                        type="text"
                        required
                        value={addressForm.address}
                        onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })}
                        className="w-full px-4 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">City</label>
                        <input
                          type="text"
                          required
                          value={addressForm.city}
                          onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">State</label>
                        <input
                          type="text"
                          required
                          value={addressForm.state}
                          onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">Postal Code</label>
                        <input
                          type="text"
                          required
                          value={addressForm.postalCode}
                          onChange={(e) => setAddressForm({ ...addressForm, postalCode: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="flex space-x-3 pt-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold tracking-widest uppercase rounded-full cursor-pointer transition-colors shadow-xs"
                      >
                        Save Address
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAddressForm(user.shippingAddress || addressForm);
                          setAddressEditing(false);
                        }}
                        className="px-6 py-2.5 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-full text-xs font-mono tracking-widest uppercase hover:bg-neutral-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 p-6 rounded-2xl space-y-4">
                    {user.shippingAddress && user.shippingAddress.address ? (
                      <div className="space-y-2 text-xs font-light">
                        <p className="font-semibold text-neutral-900 dark:text-white uppercase tracking-wider font-mono text-[10px]">Active Address</p>
                        <p className="text-neutral-800 dark:text-neutral-200 text-sm">{user.shippingAddress.fullName}</p>
                        <p className="text-neutral-500 dark:text-neutral-400">{user.shippingAddress.address}</p>
                        <p className="text-neutral-500 dark:text-neutral-400">{user.shippingAddress.city}, {user.shippingAddress.state} {user.shippingAddress.postalCode}</p>
                        <p className="text-neutral-500 dark:text-neutral-400 pt-2 border-t border-neutral-50 dark:border-neutral-800/60 font-mono text-[10px]">Phone: {user.shippingAddress.phone}</p>
                      </div>
                    ) : (
                      <div className="py-6 text-center">
                        <p className="text-xs font-mono text-neutral-400 dark:text-neutral-500 mb-4">No shipping address coordinates have been logged yet.</p>
                        <button
                          onClick={() => setAddressEditing(true)}
                          className="px-6 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold tracking-widest uppercase rounded-full cursor-pointer"
                        >
                          Establish Default Address
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* 4. CONFIGURATIONS TAB */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
                id="tab-settings"
              >
                <div>
                  <h2 className="font-serif text-xl font-medium text-neutral-900 dark:text-white">
                    Collector Configurations
                  </h2>
                  <p className="text-xs text-neutral-400 dark:text-neutral-500 font-light mt-1">
                    Configure your private communications, bidding notification protocols, and catalogs.
                  </p>
                </div>

                {/* Configurations parameters */}
                <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-2xl p-6 space-y-5 text-xs font-light">
                  <div className="flex items-center justify-between pb-4 border-b border-neutral-50 dark:border-neutral-800">
                    <div>
                      <p className="font-semibold text-neutral-900 dark:text-white font-mono text-[10px] uppercase tracking-wider">VIP Auction Catalogues</p>
                      <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">Receive complimentary physical canvas brochures of quarterly auctions.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-amber-600 w-4 h-4 cursor-pointer" />
                  </div>

                  <div className="flex items-center justify-between pb-4 border-b border-neutral-50 dark:border-neutral-800">
                    <div>
                      <p className="font-semibold text-neutral-900 dark:text-white font-mono text-[10px] uppercase tracking-wider">Atelier Security Alerts</p>
                      <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">Notify me via SMS when physical dispatch tracking updates.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="accent-amber-600 w-4 h-4 cursor-pointer" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-neutral-900 dark:text-white font-mono text-[10px] uppercase tracking-wider">Curator Correspondence</p>
                      <p className="text-neutral-500 dark:text-neutral-400 mt-0.5">Allow direct, personalized phone contact from our curatorial executives.</p>
                    </div>
                    <input type="checkbox" className="accent-amber-600 w-4 h-4 cursor-pointer" />
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

      </div>

    </div>
  );
};
