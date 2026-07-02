import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthWarningModal } from './components/AuthWarningModal';

// Pages
import { Home } from './pages/Home';
import { Gallery } from './pages/Gallery';
import { ArtworkDetails } from './pages/ArtworkDetails';
import { Artists } from './pages/Artists';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { Account } from './pages/Account';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';

import { motion, AnimatePresence } from 'motion/react';

const GalleryAppContent: React.FC = () => {
  const { currentPage } = useApp();

  // Route resolver helper
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'gallery':
        return <Gallery />;
      case 'artwork-details':
        return <ArtworkDetails />;
      case 'artists':
        return <Artists />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'login':
        return <Login />;
      case 'signup':
        return <SignUp />;
      case 'account':
        return <Account />;
      case 'cart':
        return <Cart />;
      case 'checkout':
        return <Checkout />;
      case 'order-success':
        return <OrderSuccess />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-neutral-950 text-neutral-850 dark:text-neutral-100 transition-colors duration-300">
      {/* Global Navigation Hub */}
      <Navbar />

      {/* Main Content Area with elegant fade and slide transition per screen */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Global Auth Warning Modal */}
      <AuthWarningModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <GalleryAppContent />
    </AppProvider>
  );
}
