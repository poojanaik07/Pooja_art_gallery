import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PageType } from '../types';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  Linkedin, 
  Youtube, 
  Twitter, 
  ExternalLink, 
  ArrowUp, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Package, 
  Truck, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { IMAGES } from '../data/images';

const INSTAGRAM_PHOTOS = [
  IMAGES.mysticLotus,
  IMAGES.eternalRaga,
  'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1552353617-3bfd679b3bad?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=400&q=80'
];

// Custom Pinterest SVG Icon since Lucide doesn't have a Pinterest export
const PinterestIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.168-2.914 1.023 0 1.517.769 1.517 1.689 0 1.029-.655 2.568-.992 3.993-.283 1.194.599 2.169 1.775 2.169 2.13 0 3.768-2.246 3.768-5.488 0-2.868-2.061-4.874-5.004-4.874-3.41 0-5.409 2.558-5.409 5.198 0 1.03.397 2.133.892 2.734.098.119.112.224.083.345l-.333 1.36c-.053.22-.176.267-.406.16-1.52-.707-2.47-2.928-2.47-4.713 0-3.839 2.79-7.362 8.04-7.362 4.22 0 7.498 3.01 7.498 7.025 0 4.195-2.643 7.571-6.315 7.571-1.233 0-2.393-.64-2.79-1.398l-.761 2.9c-.275 1.047-1.018 2.361-1.516 3.172A12.016 12.016 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
  </svg>
);

export const Footer: React.FC = () => {
  const { navigate } = useApp();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (page: PageType) => {
    navigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-900 pt-16 relative overflow-hidden font-sans" id="premium-footer">
      
      {/* 6. Newsletter Subscription Header Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-neutral-900 border border-neutral-800/80 rounded-3xl p-8 sm:p-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase font-bold">
                Stay Inspired
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white tracking-wide font-medium">
                Subscribe to receive updates about new artwork collections, featured artists, and exclusive exhibitions.
              </h3>
            </div>
            
            <div className="lg:col-span-6">
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-grow px-5 py-3.5 bg-neutral-950 text-white rounded-xl border border-neutral-800 focus:outline-none focus:border-amber-500 text-xs sm:text-sm font-light transition-all placeholder:text-neutral-600"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-medium text-xs sm:text-sm rounded-xl transition-colors shrink-0 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
                
                <AnimatePresence>
                  {isSubscribed && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="text-xs text-amber-400 font-light flex items-center gap-2 pt-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                      <span>Thank you! You have successfully subscribed to our newsletter.</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* 10. Gallery Statistics Banner */}
      <div className="border-y border-neutral-900 bg-neutral-950/50 py-12 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              className="space-y-1.5"
            >
              <h4 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight">
                150+
              </h4>
              <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                Artworks
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-1.5"
            >
              <h4 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight">
                35+
              </h4>
              <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                Artists
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-1.5"
            >
              <h4 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight">
                5,000+
              </h4>
              <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                Happy Customers
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-1.5"
            >
              <h4 className="font-serif text-3xl sm:text-4xl text-white font-medium tracking-tight">
                20+
              </h4>
              <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                Collections
              </p>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-12 mb-16">
        
        {/* Column 1: Gallery Info, Trust Badges, Payment UI */}
        <div className="md:col-span-1 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div onClick={() => handleNav('home')} className="cursor-pointer flex flex-col group">
              <span className="font-serif text-xl tracking-[0.2em] font-medium text-white group-hover:text-amber-500 transition-colors duration-300">
                Art Gallery
              </span>
              <span className="text-[8px] tracking-[0.4em] font-light text-neutral-500 uppercase -mt-0.5">
                Premium Showcase
              </span>
            </div>
            
            <p className="text-[11px] text-neutral-500 leading-relaxed font-light">
              Discover a curated collection of timeless artworks that celebrate creativity, culture, and artistic excellence. Our gallery offers carefully selected paintings and artwork for collectors, enthusiasts, and anyone who appreciates fine art.
            </p>
          </div>

          {/* 9. Trust Badges */}
          <div className="space-y-2.5 pt-2">
            <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase block font-semibold">
              Guarantees & Trust
            </span>
            <div className="flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-850 text-[10px] text-neutral-400 font-light">
                <CheckCircle2 className="w-3 h-3 text-amber-500" /> Secure Checkout
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-850 text-[10px] text-neutral-400 font-light">
                <Sparkles className="w-3 h-3 text-amber-500" /> Original Artwork
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-850 text-[10px] text-neutral-400 font-light">
                <ShieldCheck className="w-3 h-3 text-amber-500" /> Quality Assured
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-850 text-[10px] text-neutral-400 font-light">
                <Package className="w-3 h-3 text-amber-500" /> Safe Packaging
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-850 text-[10px] text-neutral-400 font-light">
                <Truck className="w-3 h-3 text-amber-500" /> Fast Delivery
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-[10px] font-bold tracking-widest text-white uppercase mb-6 font-mono">
            Quick Links
          </h4>
          <ul className="space-y-3.5 text-xs">
            {[
              { label: 'Home', page: 'home' as PageType },
              { label: 'Gallery', page: 'gallery' as PageType },
              { label: 'Artists', page: 'artists' as PageType },
              { label: 'About Us', page: 'about' as PageType },
              { label: 'Contact', page: 'contact' as PageType },
              { label: 'Login', page: 'login' as PageType },
              { label: 'Sign Up', page: 'signup' as PageType },
              { label: 'Cart', page: 'cart' as PageType }
            ].map((link, idx) => (
              <li key={idx}>
                <button 
                  onClick={() => handleNav(link.page)} 
                  className="hover:text-amber-500 text-neutral-400 transition-colors cursor-pointer font-light flex items-center group relative overflow-hidden py-0.5"
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-500 group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Collections */}
        <div>
          <h4 className="text-[10px] font-bold tracking-widest text-white uppercase mb-6 font-mono">
            Collections
          </h4>
          <ul className="space-y-3.5 text-xs">
            {[
              'Abstract Art',
              'Modern Art',
              'Landscape Paintings',
              'Portrait Art',
              'Nature Collection',
              'Black & White Collection',
              'Contemporary Art',
              'Digital Art'
            ].map((col, idx) => (
              <li key={idx}>
                <button 
                  onClick={() => handleNav('gallery')}
                  className="hover:text-amber-500 text-neutral-400 transition-colors cursor-pointer font-light flex items-center group relative overflow-hidden py-0.5"
                >
                  <span className="relative z-10">{col}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-500 group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Customer Support */}
        <div>
          <h4 className="text-[10px] font-bold tracking-widest text-white uppercase mb-6 font-mono">
            Customer Support
          </h4>
          <ul className="space-y-3.5 text-xs">
            {[
              'Help Center',
              'Frequently Asked Questions (FAQ)',
              'Shipping Information',
              'Return & Refund Policy',
              'Privacy Policy',
              'Terms & Conditions',
              'Secure Payments'
            ].map((sup, idx) => (
              <li key={idx}>
                <button 
                  onClick={() => handleNav('contact')}
                  className="hover:text-amber-500 text-neutral-400 transition-colors cursor-pointer font-light flex items-center group relative overflow-hidden py-0.5"
                >
                  <span className="relative z-10">{sup}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-500 group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 5: Contact Information */}
        <div className="space-y-5">
          <h4 className="text-[10px] font-bold tracking-widest text-white uppercase mb-6 font-mono">
            Contact Information
          </h4>
          <div className="space-y-4 text-xs font-light">
            <div className="flex items-start space-x-3 leading-relaxed">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-medium">Art Gallery Studio</p>
                <p className="text-neutral-500">Mumbai, Maharashtra, India</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-amber-500 shrink-0" />
              <a href="tel:+919876543210" className="hover:text-amber-500 transition-colors">
                +91 98765 43210
              </a>
            </div>

            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-amber-500 shrink-0" />
              <a href="mailto:hello@artgallery.com" className="hover:text-amber-500 transition-colors">
                hello@artgallery.com
              </a>
            </div>

            <div className="flex items-start space-x-3 leading-relaxed">
              <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-medium">Working Hours</p>
                <p className="text-neutral-500">Mon – Sat: 10:00 AM – 7:00 PM</p>
                <p className="text-neutral-500">Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 8. Accepted Payment Methods Banner */}
      <div className="border-t border-neutral-900/60 bg-neutral-950/40 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block font-semibold">
            Accepted Payment Methods
          </span>
          <div className="flex flex-wrap gap-2 justify-center items-center">
            {['Visa', 'MasterCard', 'RuPay', 'UPI', 'Google Pay', 'PhonePe', 'Paytm'].map((pay, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1 bg-neutral-900 border border-neutral-850 rounded text-[10px] text-neutral-400 font-medium font-mono hover:border-amber-500/30 transition-colors"
              >
                {pay}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 13. Copyright & Secondary Links Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-neutral-900 py-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-neutral-600 font-mono gap-4">
        <div className="space-y-1 text-center md:text-left">
          <p>© 2026 Art Gallery. All Rights Reserved.</p>
          <p className="text-neutral-500">
            Designed and Developed by <span className="text-amber-500/80 hover:text-amber-500 font-medium transition-colors">Pooja Naik</span>.
          </p>
        </div>
        
        {/* 7. Social Media Icons (Animated) */}
        <div className="flex items-center gap-3">
          {[
            { icon: <Instagram className="w-4 h-4" />, label: 'Instagram', url: 'https://instagram.com' },
            { icon: <Facebook className="w-4 h-4" />, label: 'Facebook', url: 'https://facebook.com' },
            { icon: <PinterestIcon />, label: 'Pinterest', url: 'https://pinterest.com' },
            { icon: <Twitter className="w-4 h-4" />, label: 'Twitter', url: 'https://twitter.com' },
            { icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn', url: 'https://linkedin.com' },
            { icon: <Youtube className="w-4 h-4" />, label: 'YouTube', url: 'https://youtube.com' }
          ].map((soc, idx) => (
            <motion.a
              key={idx}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-amber-500 rounded-full transition-colors border border-neutral-850"
              title={soc.label}
            >
              {soc.icon}
            </motion.a>
          ))}
        </div>

        <div className="flex space-x-6">
          <button onClick={() => handleNav('contact')} className="hover:text-neutral-400 transition-colors cursor-pointer">Privacy Policy</button>
          <button onClick={() => handleNav('contact')} className="hover:text-neutral-400 transition-colors cursor-pointer">Terms & Conditions</button>
          <button onClick={() => handleNav('contact')} className="hover:text-neutral-400 transition-colors cursor-pointer">Cookies Policy</button>
        </div>
      </div>

      {/* 12. Floating Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-full shadow-2xl z-50 transition-colors border border-amber-600/20 cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4 stroke-[3]" />
          </motion.button>
        )}
      </AnimatePresence>

    </footer>
  );
};
