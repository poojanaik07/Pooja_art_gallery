import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageType } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ShoppingBag, 
  Sun, 
  Moon, 
  Search, 
  User as UserIcon, 
  LogOut 
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    theme, 
    toggleTheme, 
    currentPage, 
    navigate, 
    cart, 
    user, 
    authLoading,
    logout, 
    searchQuery, 
    setSearchQuery 
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const navItems = [
    { label: 'Home', page: 'home' as PageType },
    { label: 'Gallery', page: 'gallery' as PageType },
    { label: 'The Artist', page: 'artists' as PageType },
    { label: 'About', page: 'about' as PageType },
    { label: 'Contact', page: 'contact' as PageType },
  ];

  const handleNavClick = (page: PageType) => {
    navigate(page);
    setMobileMenuOpen(false);
  };

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full transition-colors duration-300 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="cursor-pointer group flex flex-col"
          id="navbar-logo"
        >
          <span className="font-serif text-2xl tracking-[0.25em] font-medium text-neutral-900 dark:text-white group-hover:text-amber-600 transition-colors duration-300">
            POOJA
          </span>
          <span className="text-[9px] tracking-[0.45em] font-light text-neutral-400 dark:text-neutral-500 uppercase -mt-0.5 pl-0.5">
            Fine Art Gallery
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => handleNavClick(item.page)}
              className={`font-sans text-[13px] tracking-widest uppercase transition-all duration-300 relative py-1 cursor-pointer ${
                currentPage === item.page || (item.page === 'gallery' && currentPage === 'artwork-details')
                  ? 'text-amber-600 font-medium'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              {item.label}
              {(currentPage === item.page || (item.page === 'gallery' && currentPage === 'artwork-details')) && (
                <motion.span 
                  layoutId="nav-underline" 
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-amber-600"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-3 sm:space-x-4" id="navbar-controls">
          
          {/* Search Toggle */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {showSearchInput && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (currentPage !== 'gallery') {
                      navigate('gallery');
                    }
                  }}
                  className="mr-2 w-28 sm:w-44 px-3 py-1 text-xs border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white rounded-full focus:outline-none focus:border-amber-600 transition-colors"
                />
              )}
            </AnimatePresence>
            <button 
              onClick={() => {
                setShowSearchInput(!showSearchInput);
                if (!showSearchInput && currentPage !== 'gallery') {
                  navigate('gallery');
                }
              }}
              className="p-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white cursor-pointer transition-colors rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
              title="Search artworks and artists"
              id="search-toggle-btn"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white cursor-pointer transition-colors rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            id="theme-toggle-btn"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          {/* Shopping Cart */}
          <button
            onClick={() => handleNavClick('cart')}
            className={`p-2 relative text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white cursor-pointer transition-colors rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 ${
              currentPage === 'cart' ? 'text-amber-600 dark:text-amber-500 bg-amber-50/50 dark:bg-amber-950/20' : ''
            }`}
            title="Shopping Cart"
            id="cart-nav-btn"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-amber-600 text-white rounded-full text-[9px] font-mono font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth Trigger / Account */}
          <div className="hidden md:flex items-center space-x-2 border-l border-neutral-200 dark:border-neutral-800 pl-4">
            {authLoading ? (
              <span className="w-20 h-8 bg-neutral-100 dark:bg-neutral-800 rounded-full animate-pulse" />
            ) : user ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleNavClick('account')}
                  className="flex items-center space-x-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-widest py-1"
                  id="nav-my-account-btn"
                >
                  <span className="w-7 h-7 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
                    <UserIcon className="w-3.5 h-3.5 text-neutral-600 dark:text-neutral-300" />
                  </span>
                  <span className="max-w-[100px] truncate">{user.fullName.split(' ')[0]}</span>
                </button>
                <button
                  onClick={() => logout()}
                  className="flex items-center space-x-1.5 px-3 py-1.5 text-[11px] tracking-widest uppercase text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer transition-colors rounded-full border border-red-200/60 dark:border-red-900/40"
                  title="Log Out"
                  id="nav-logout-btn"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleNavClick('login')}
                  className="text-[12px] tracking-widest uppercase text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white cursor-pointer py-1"
                  id="nav-login-btn"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavClick('signup')}
                  className="text-[11px] tracking-widest uppercase bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 px-4 py-1.5 rounded-full cursor-pointer font-medium transition-colors shadow-sm"
                  id="nav-signup-btn"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white cursor-pointer transition-colors rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Menu Slider */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-20 left-0 right-0 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/95 backdrop-blur-lg shadow-lg z-40 px-6 py-8 flex flex-col space-y-6"
            id="mobile-nav-menu"
          >
            {/* Nav Items */}
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`text-left font-serif text-lg tracking-widest py-1 cursor-pointer border-b border-neutral-50 dark:border-neutral-800/50 pb-2 ${
                    currentPage === item.page || (item.page === 'gallery' && currentPage === 'artwork-details')
                      ? 'text-amber-600 dark:text-amber-500 font-medium'
                      : 'text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Account Options in Mobile */}
            <div className="border-t border-neutral-100 dark:border-neutral-800 pt-6">
              {authLoading ? (
                <div className="w-full h-10 bg-neutral-100 dark:bg-neutral-800 rounded-full animate-pulse" />
              ) : user ? (
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center space-x-3 text-neutral-900 dark:text-white">
                    <span className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
                      <UserIcon className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
                    </span>
                    <div>
                      <p className="text-sm font-medium">{user.fullName}</p>
                      <p className="text-xs text-neutral-400">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleNavClick('account')}
                    className="w-full py-2 text-center text-xs tracking-widest uppercase border border-neutral-200 dark:border-neutral-700 rounded-full text-neutral-700 dark:text-neutral-300 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  >
                    My Account
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 text-center text-xs tracking-widest uppercase bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 rounded-full cursor-pointer hover:bg-red-100 transition-colors flex items-center justify-center space-x-2"
                    id="mobile-logout-btn"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log Out</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => handleNavClick('login')}
                    className="w-full py-2.5 text-center text-xs tracking-widest uppercase border border-neutral-200 dark:border-neutral-700 rounded-full text-neutral-700 dark:text-neutral-300 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => handleNavClick('signup')}
                    className="w-full py-2.5 text-center text-xs tracking-widest uppercase bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full cursor-pointer font-medium hover:opacity-90 transition-opacity"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
