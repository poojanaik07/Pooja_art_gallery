import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { PageType } from '../types';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Trash2, 
  HelpCircle, 
  Instagram, 
  Facebook, 
  Linkedin, 
  Youtube, 
  Twitter, 
  ExternalLink, 
  ShieldCheck, 
  Award, 
  Sparkles, 
  Check, 
  MessageSquare, 
  X, 
  ChevronDown, 
  Globe, 
  Lock,
  ArrowRight,
  Info,
  Sparkle
} from 'lucide-react';

// Custom Pinterest SVG Icon since Lucide doesn't have a Pinterest export
const PinterestIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" {...props}>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.168-2.914 1.023 0 1.517.769 1.517 1.689 0 1.029-.655 2.568-.992 3.993-.283 1.194.599 2.169 1.775 2.169 2.13 0 3.768-2.246 3.768-5.488 0-2.868-2.061-4.874-5.004-4.874-3.41 0-5.409 2.558-5.409 5.198 0 1.03.397 2.133.892 2.734.098.119.112.224.083.345l-.333 1.36c-.053.22-.176.267-.406.16-1.52-.707-2.47-2.928-2.47-4.713 0-3.839 2.79-7.362 8.04-7.362 4.22 0 7.498 3.01 7.498 7.025 0 4.195-2.643 7.571-6.315 7.571-1.233 0-2.393-.64-2.79-1.398l-.761 2.9c-.275 1.047-1.018 2.361-1.516 3.172A12.016 12.016 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
  </svg>
);

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

export const Contact: React.FC = () => {
  const { navigate } = useApp();
  
  // Contact Form States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Active FAQ indexes
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Newsletter states
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Live Chat States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'bot', text: 'Hello! 👋 Welcome to our Luxury Art Gallery support.', time: 'Just now' },
    { id: '2', sender: 'bot', text: 'How can we assist you with our curated masterworks today?', time: 'Just now' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Mouse Parallax Effect on Hero
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll chat to bottom on new messages
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isTyping]);

  // Form Live Validation
  const validateField = (name: string, value: string) => {
    let errors = { ...formErrors };
    if (name === 'fullName') {
      if (!value.trim()) {
        errors.fullName = 'Full Name is required';
      } else if (value.trim().length < 3) {
        errors.fullName = 'Name must be at least 3 characters';
      } else {
        delete errors.fullName;
      }
    }
    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) {
        errors.email = 'Email address is required';
      } else if (!emailRegex.test(value)) {
        errors.email = 'Please enter a valid email address';
      } else {
        delete errors.email;
      }
    }
    if (name === 'message') {
      if (!value.trim()) {
        errors.message = 'Message is required';
      } else if (value.trim().length < 10) {
        errors.message = 'Please type a slightly longer message (min 10 chars)';
      } else {
        delete errors.message;
      }
    }
    setFormErrors(errors);
  };

  const handleInputChange = (field: string, val: string) => {
    if (field === 'fullName') setFullName(val);
    if (field === 'email') setEmail(val);
    if (field === 'phone') setPhone(val);
    if (field === 'subject') setSubject(val);
    if (field === 'message') setMessage(val);
    
    validateField(field, val);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final check
    const errors: { [key: string]: string } = {};
    if (!fullName.trim()) errors.fullName = 'Full Name is required';
    if (!email.trim()) errors.email = 'Email address is required';
    if (!message.trim()) errors.message = 'Message is required';
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsFormSubmitting(true);
    
    // Simulate premium submission sequence
    setTimeout(() => {
      setIsFormSubmitting(false);
      setIsFormSubmitted(true);
    }, 2000);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setFormErrors({});
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => {
        setNewsletterSubscribed(false);
      }, 5000);
    }
  };

  const sendChatMessage = (textToSend?: string) => {
    const text = textToSend || chatInput;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    if (!textToSend) setChatInput('');

    // Trigger typing simulation
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      
      let reply = "Thank you for reaching out! A gallery specialist will be in touch shortly.";
      const query = text.toLowerCase();
      
      if (query.includes('price') || query.includes('cost') || query.includes('buy')) {
        reply = "Pricing ranges from ₹5,00,000 to ₹35,00,000 depending on dimensions, medium, and catalog context. Authentic certificates are included with all original purchases.";
      } else if (query.includes('ship') || query.includes('delivery')) {
        reply = "We offer white-glove, fully insured, museum-grade domestic and international shipping. Every shipment is carefully crated to preserve canvas tension.";
      } else if (query.includes('custom') || query.includes('commission')) {
        reply = "Yes, our key artists like Pooja Naik accept custom architectural painting commissions to coordinate with specific private room sizes.";
      } else if (query.includes('visit') || query.includes('mumbai') || query.includes('where')) {
        reply = "Our flagship studio is located in Mumbai, Maharashtra, India. Private preview visits are scheduled in advance by clicking the booking link above.";
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setChatMessages(prev => [...prev, botMsg]);
    }, 1500);
  };

  const faqs = [
    {
      q: "How can I purchase an artwork?",
      a: "Artworks can be purchased directly via our online catalog with fully insured white-glove shipping. You can also complete your curation over the phone or book a private penthouse view at our Mumbai coordinates to purchase physically."
    },
    {
      q: "Do you ship internationally?",
      a: "Yes, we ship globally using specialized art transport services. Artworks are wrapped in museum-grade moisture-sealed layers and safely secured in custom double-wall timber crates. Import customs and full transport insurance are fully covered."
    },
    {
      q: "Can I request custom artwork?",
      a: "Certainly. Our premier artists, including Pooja Naik, accept bespoke commission requests. We schedule a spatial layout consultation to coordinate with your home illumination, high ceilings, acoustics, and interior accents."
    },
    {
      q: "How long does delivery take?",
      a: "Domestic deliveries across major metropolitan regions (Mumbai, Delhi, Bangalore) are completed within 5-7 business days. International white-glove dispatches take approximately 10-14 days depending on custom declarations."
    },
    {
      q: "What payment methods are accepted?",
      a: "We accept Visa, MasterCard, RuPay, UPI, Net Banking, secure bank transfers (NEFT/RTGS), and major luxury concierge financial lines. All online transactions are encrypted via end-to-end secure gateways."
    },
    {
      q: "Can I return an artwork?",
      a: "We want you to be completely captivated by your masterpiece. If the artwork does not integrate perfectly into your space, we offer a 14-day premium return period from the date of physical receipt. The artwork must be repackaged in its original museum crate."
    }
  ];

  return (
    <div className="bg-neutral-50 dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-300 pb-0 font-sans relative overflow-hidden" id="premium-contact-page">
      
      {/* BACKGROUND FLOATING GRADIENTS & SHAPES */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 right-1/10 w-80 h-80 bg-orange-600/5 dark:bg-orange-600/5 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Decorative Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-45">
        <div className="absolute top-[20%] left-[15%] w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDuration: '6s' }} />
        <div className="absolute top-[60%] right-[12%] w-1.5 h-1.5 bg-amber-300 rounded-full animate-ping" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[25%] left-[25%] w-2 h-2 bg-orange-400 rounded-full animate-pulse" style={{ animationDuration: '5s' }} />
      </div>

      {/* 1. HERO SECTION WITH PARALLAX & BG IMAGE */}
      <section className="relative min-h-[70vh] flex items-center justify-center py-24 sm:py-32 overflow-hidden border-b border-neutral-200/50 dark:border-neutral-900">
        {/* Parallax Background */}
        <div 
          className="absolute inset-0 z-0 scale-105 transition-transform duration-300 ease-out"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            backgroundImage: `linear-gradient(to bottom, rgba(10, 10, 10, 0.45), rgba(10, 10, 10, 0.85)), url('https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?auto=format&fit=crop&w=1920&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        {/* Golden Sparkle Shapes in Hero */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-20 left-[10%] opacity-20 text-amber-400 hidden sm:block"
          >
            <Sparkle className="w-12 h-12" />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute bottom-20 right-[15%] opacity-20 text-amber-500 hidden sm:block"
          >
            <Sparkle className="w-16 h-16" />
          </motion.div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-amber-400 text-[10px] font-mono tracking-[0.3em] uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXQUISITE CONCIERGE SUPPORT</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none font-normal"
          >
            Get in Touch
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-neutral-300 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Have a question about an artwork or need assistance? We'd love to hear from you. Reach out to us, and our team will respond as soon as possible.
          </motion.p>

          {/* Scroll Down Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer text-white/50 hover:text-white transition-colors"
            onClick={() => {
              const el = document.getElementById('contact-grid');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="text-[10px] font-mono tracking-widest uppercase">Scroll to Discover</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-6 bg-amber-500 rounded-full"
            />
          </motion.div>
        </div>
      </section>

      {/* MAIN CONTAINER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28" id="contact-grid">
        
        {/* 2. CONTACT INFORMATION CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          
          {/* Card 1: Visit Us */}
          <motion.div 
            whileHover={{ y: -8, scale: 1.02 }}
            className="p-8 bg-white dark:bg-neutral-900/60 rounded-3xl border border-neutral-200/50 dark:border-neutral-850/60 shadow-xl shadow-neutral-100/10 dark:shadow-none flex flex-col items-center text-center space-y-4 group relative overflow-hidden transition-all duration-300"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute -inset-10 bg-amber-500/5 rounded-full blur-2xl group-hover:opacity-100 opacity-0 transition-opacity pointer-events-none" />
            
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/20 shadow-inner group-hover:rotate-6 transition-transform duration-300">
              <MapPin className="w-5 h-5" />
            </div>
            
            <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white">Visit Us</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              📍 Mumbai, Maharashtra, India
            </p>
            <span className="text-[10px] font-mono text-amber-600 dark:text-amber-500 font-semibold group-hover:underline cursor-pointer pt-2">
              View Directions →
            </span>
          </motion.div>

          {/* Card 2: Email Us */}
          <motion.div 
            whileHover={{ y: -8, scale: 1.02 }}
            className="p-8 bg-white dark:bg-neutral-900/60 rounded-3xl border border-neutral-200/50 dark:border-neutral-850/60 shadow-xl shadow-neutral-100/10 dark:shadow-none flex flex-col items-center text-center space-y-4 group relative overflow-hidden transition-all duration-300"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute -inset-10 bg-orange-500/5 rounded-full blur-2xl group-hover:opacity-100 opacity-0 transition-opacity pointer-events-none" />
            
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-5 h-5" />
            </div>
            
            <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white">Email Us</h3>
            <a 
              href="mailto:hello@artgallery.com" 
              className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed hover:text-amber-500 dark:hover:text-amber-400 break-all transition-colors"
            >
              ✉ hello@artgallery.com
            </a>
            <span className="text-[10px] font-mono text-amber-600 dark:text-amber-500 font-semibold pt-2">
              Dispatched 24/7
            </span>
          </motion.div>

          {/* Card 3: Call Us */}
          <motion.div 
            whileHover={{ y: -8, scale: 1.02 }}
            className="p-8 bg-white dark:bg-neutral-900/60 rounded-3xl border border-neutral-200/50 dark:border-neutral-850/60 shadow-xl shadow-neutral-100/10 dark:shadow-none flex flex-col items-center text-center space-y-4 group relative overflow-hidden transition-all duration-300"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute -inset-10 bg-amber-500/5 rounded-full blur-2xl group-hover:opacity-100 opacity-0 transition-opacity pointer-events-none" />
            
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/20 shadow-inner group-hover:rotate-12 transition-transform duration-300">
              <Phone className="w-5 h-5" />
            </div>
            
            <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white">Call Us</h3>
            <a 
              href="tel:+919876543210" 
              className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
            >
              📞 +91 98765 43210
            </a>
            <span className="text-[10px] font-mono text-amber-600 dark:text-amber-500 font-semibold pt-2">
              Direct Concierge Line
            </span>
          </motion.div>

          {/* Card 4: Working Hours */}
          <motion.div 
            whileHover={{ y: -8, scale: 1.02 }}
            className="p-8 bg-white dark:bg-neutral-900/60 rounded-3xl border border-neutral-200/50 dark:border-neutral-850/60 shadow-xl shadow-neutral-100/10 dark:shadow-none flex flex-col items-center text-center space-y-4 group relative overflow-hidden transition-all duration-300"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-500 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute -inset-10 bg-amber-500/5 rounded-full blur-2xl group-hover:opacity-100 opacity-0 transition-opacity pointer-events-none" />
            
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/20 shadow-inner group-hover:animate-pulse transition-transform duration-300">
              <Clock className="w-5 h-5" />
            </div>
            
            <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white">Working Hours</h3>
            <div className="text-sm text-neutral-600 dark:text-neutral-400 font-light leading-relaxed space-y-0.5">
              <p>Monday – Saturday</p>
              <p className="font-medium text-neutral-900 dark:text-neutral-200">10:00 AM – 7:00 PM</p>
              <p className="text-neutral-400 dark:text-neutral-500 text-xs">Sunday – Closed</p>
            </div>
          </motion.div>

        </div>

        {/* 3. CONTACT FORM & WHY US COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* CONTACT FORM BLOCK (LEFT 7 COLS) */}
          <div className="lg:col-span-7 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/50 dark:border-neutral-850 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="mb-8 space-y-2 relative z-10">
              <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-bold block">
                INQUIRY FORM
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 dark:text-white font-medium">
                Send a Message
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light">
                Submit an inquiry and our curatorial desk will coordinate with you.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!isFormSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-6 relative z-10">
                  
                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="relative">
                      <input
                        type="text"
                        id="fullName"
                        required
                        value={fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        placeholder=" "
                        className="peer w-full px-4 py-3.5 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl focus:outline-none focus:border-amber-500 text-neutral-900 dark:text-white transition-all placeholder:opacity-0 focus:placeholder:opacity-100"
                      />
                      <label 
                        htmlFor="fullName"
                        className="absolute left-4 top-3.5 text-xs text-neutral-400 dark:text-neutral-500 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[9px] peer-focus:text-amber-500 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[9px] peer-[:not(:placeholder-shown)]:text-amber-500"
                      >
                        Full Name
                      </label>
                      {formErrors.fullName && (
                        <p className="text-[10px] text-red-500 font-mono mt-1 pl-1">{formErrors.fullName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        required
                        value={email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder=" "
                        className="peer w-full px-4 py-3.5 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl focus:outline-none focus:border-amber-500 text-neutral-900 dark:text-white transition-all placeholder:opacity-0 focus:placeholder:opacity-100"
                      />
                      <label 
                        htmlFor="email"
                        className="absolute left-4 top-3.5 text-xs text-neutral-400 dark:text-neutral-500 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[9px] peer-focus:text-amber-500 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[9px] peer-[:not(:placeholder-shown)]:text-amber-500"
                      >
                        Email Address
                      </label>
                      {formErrors.email && (
                        <p className="text-[10px] text-red-500 font-mono mt-1 pl-1">{formErrors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Phone & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="relative">
                      <input
                        type="tel"
                        id="phone"
                        value={phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder=" "
                        className="peer w-full px-4 py-3.5 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl focus:outline-none focus:border-amber-500 text-neutral-900 dark:text-white transition-all placeholder:opacity-0 focus:placeholder:opacity-100"
                      />
                      <label 
                        htmlFor="phone"
                        className="absolute left-4 top-3.5 text-xs text-neutral-400 dark:text-neutral-500 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[9px] peer-focus:text-amber-500 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[9px] peer-[:not(:placeholder-shown)]:text-amber-500"
                      >
                        Phone Number (Optional)
                      </label>
                    </div>

                    {/* Subject */}
                    <div className="relative">
                      <input
                        type="text"
                        id="subject"
                        value={subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        placeholder=" "
                        className="peer w-full px-4 py-3.5 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl focus:outline-none focus:border-amber-500 text-neutral-900 dark:text-white transition-all placeholder:opacity-0 focus:placeholder:opacity-100"
                      />
                      <label 
                        htmlFor="subject"
                        className="absolute left-4 top-3.5 text-xs text-neutral-400 dark:text-neutral-500 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[9px] peer-focus:text-amber-500 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[9px] peer-[:not(:placeholder-shown)]:text-amber-500"
                      >
                        Subject / Painting of Interest
                      </label>
                    </div>
                  </div>

                  {/* Message Input with Character Counter */}
                  <div className="relative">
                    <textarea
                      id="message"
                      required
                      maxLength={500}
                      rows={5}
                      value={message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder=" "
                      className="peer w-full px-4 py-4 text-xs bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:outline-none focus:border-amber-500 text-neutral-900 dark:text-white transition-all placeholder:opacity-0 focus:placeholder:opacity-100 resize-none"
                    />
                    <label 
                      htmlFor="message"
                      className="absolute left-4 top-4 text-xs text-neutral-400 dark:text-neutral-500 pointer-events-none transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-1.5 peer-focus:text-[9px] peer-focus:text-amber-500 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[9px] peer-[:not(:placeholder-shown)]:text-amber-500"
                    >
                      Inquiry Statement / Message
                    </label>
                    <div className="flex justify-between items-center mt-1 text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
                      <span>{formErrors.message ? <span className="text-red-500">{formErrors.message}</span> : "Minimum 10 characters"}</span>
                      <span>{message.length} / 500 characters</span>
                    </div>
                  </div>

                  {/* Actions (Reset & Send) */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-1/3 py-3.5 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-700 dark:text-white text-xs font-semibold tracking-widest uppercase rounded-xl cursor-pointer transition-colors flex items-center justify-center space-x-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Clear Form</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isFormSubmitting}
                      className="w-full sm:w-2/3 py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-xl cursor-pointer transition-all duration-300 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/25 flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {isFormSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <span className="w-4 h-4 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                          <span>Dispatching...</span>
                        </div>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 px-6 border border-neutral-150/40 dark:border-neutral-800 rounded-3xl flex flex-col items-center text-center space-y-5"
                >
                  <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/25 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center border border-emerald-150 shadow-inner">
                    <CheckCircle2 className="w-8 h-8 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl text-neutral-950 dark:text-white font-medium">Message Dispatched</h3>
                    <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed font-light">
                      Your transmission was processed. Our senior curatorial executive will establish communication within 12 business hours.
                    </p>
                  </div>
                  <div className="p-4 bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-100 dark:border-neutral-850/60 max-w-md w-full text-left font-mono text-[10px] text-neutral-500 space-y-1">
                    <p className="text-amber-500 font-bold uppercase tracking-widest mb-1 text-[8px]">DIGITAL SIGNATURE SECURED</p>
                    <p><span className="text-neutral-400">Timestamp:</span> {new Date().toLocaleString()}</p>
                    <p><span className="text-neutral-400">Recipient ID:</span> SECURE-CONCIERGE-MUMBAI</p>
                    <p><span className="text-neutral-400">Client:</span> {fullName} ({email})</p>
                  </div>
                  <button
                    onClick={() => {
                      setIsFormSubmitted(false);
                      handleReset();
                    }}
                    className="px-8 py-3.5 bg-neutral-950 hover:bg-neutral-850 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-xl cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* 8. WHY CONTACT US CARDS (RIGHT 5 COLS) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-2 mb-2">
              <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-bold block">
                GALLERY STANDARDS
              </span>
              <h2 className="font-serif text-2xl text-neutral-900 dark:text-white font-medium">
                Why Coordinate With Us?
              </h2>
            </div>

            {/* Why Us Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              
              {/* Card 1: Expert Assistance */}
              <motion.div 
                whileHover={{ x: 4 }}
                className="p-5 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/50 dark:border-neutral-850 flex gap-4 items-start shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-medium text-neutral-950 dark:text-white">Expert Assistance</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
                    Our team helps you choose the perfect artwork to enrich your aesthetic private sanctuary.
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Secure Purchase */}
              <motion.div 
                whileHover={{ x: 4 }}
                className="p-5 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/50 dark:border-neutral-850 flex gap-4 items-start shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-medium text-neutral-950 dark:text-white">Secure Purchase</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
                    Fully encrypted gateways and authentic origin verification for investment-grade art assets.
                  </p>
                </div>
              </motion.div>

              {/* Card 3: Fast Response */}
              <motion.div 
                whileHover={{ x: 4 }}
                className="p-5 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/50 dark:border-neutral-850 flex gap-4 items-start shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-medium text-neutral-950 dark:text-white">Fast Response</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
                    We usually respond within 24 hours to secure and confirm private viewing calendar listings.
                  </p>
                </div>
              </motion.div>

              {/* Card 4: Worldwide Shipping */}
              <motion.div 
                whileHover={{ x: 4 }}
                className="p-5 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/50 dark:border-neutral-850 flex gap-4 items-start shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-medium text-neutral-950 dark:text-white">Worldwide Shipping</h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
                    Artwork delivered safely across the globe in custom timbre framing crates with live GPS telemetry.
                  </p>
                </div>
              </motion.div>

            </div>

          </div>

        </div>

        {/* 4. INTERACTIVE GOOGLE MAP SECTION */}
        <div className="mb-24 space-y-6">
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-bold block">
              GALLERY COORDINATES
            </span>
            <h2 className="font-serif text-3xl text-neutral-900 dark:text-white font-medium">
              Find Our Flagship Gallery
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light max-w-md mx-auto">
              Our central showroom resides in Mumbai, offering private collectors an exclusive look at original hand-painted canvases.
            </p>
          </div>

          <motion.div 
            whileHover={{ boxShadow: '0 20px 40px -15px rgba(217, 119, 6, 0.08)' }}
            className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-[32px] overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 relative shadow-2xl group transition-all duration-300"
          >
            {/* Embedded Google Map with custom coordinates */}
            <iframe
              title="Art Gallery Mumbai Flagship"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15082.909569766627!2d72.825838!3d19.07609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1719854400000!5m2!1sen!2sin"
              className="w-full h-full border-0 grayscale dark:invert dark:opacity-85 transition-transform duration-500 group-hover:scale-[1.01]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Interactive floating indicator overlay */}
            <div className="absolute bottom-6 left-6 bg-neutral-950/95 backdrop-blur-md border border-neutral-850 p-4 rounded-2xl shadow-xl max-w-sm hidden sm:block">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping shrink-0 mt-1.5" />
                <div className="space-y-1.5">
                  <h4 className="font-serif text-sm font-medium text-white">Mumbai Curation Penthouse</h4>
                  <p className="text-[11px] text-neutral-400 font-light leading-relaxed">
                    Atelier Coordinates situated near Bandra West. Direct private elevator to Level 18 with scenic bay view.
                  </p>
                  <p className="text-[9px] font-mono text-amber-500">19.0760° N, 72.8258° E</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 5. FREQUENTLY ASKED QUESTIONS */}
        <div className="mb-24 max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2 mb-10">
            <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-bold block">
              HELP CENTER
            </span>
            <h2 className="font-serif text-3xl text-neutral-900 dark:text-white font-medium">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light">
              Find immediate answers regarding curation, safe timber crating, shipping insurance, and bespoke returns.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/50 dark:border-neutral-850 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-850/30 transition-all"
                >
                  <span className="font-serif text-sm sm:text-base text-neutral-950 dark:text-white font-medium pr-4">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: activeFaq === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-amber-500 shrink-0"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed border-t border-neutral-100 dark:border-neutral-800/85">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* 7. SOCIAL MEDIA PREMIUM CARDS */}
        <div className="mb-24 space-y-6">
          <div className="text-center space-y-2 mb-10">
            <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-bold block">
              SOCIAL CONNECTIVITY
            </span>
            <h2 className="font-serif text-3xl text-neutral-900 dark:text-white font-medium">
              Join Our Global Art Community
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light">
              Follow our aesthetic daily releases, behind-the-scenes brushwork sessions, and live exhibitions.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: 'Instagram', handle: '@poojanaik_fineart', icon: <Instagram className="w-5 h-5" />, bg: 'from-pink-500/10 to-amber-500/10 hover:border-pink-500/30' },
              { label: 'Facebook', handle: 'Art Gallery', icon: <Facebook className="w-5 h-5" />, bg: 'from-blue-600/10 to-indigo-600/10 hover:border-blue-600/30' },
              { label: 'Pinterest', handle: 'Pooja Naik FineArt', icon: <PinterestIcon />, bg: 'from-red-600/10 to-pink-600/10 hover:border-red-600/30' },
              { label: 'LinkedIn', handle: 'Pooja Naik', icon: <Linkedin className="w-5 h-5" />, bg: 'from-sky-600/10 to-blue-700/10 hover:border-sky-600/30' },
              { label: 'YouTube', handle: 'Pooja Naik Studio', icon: <Youtube className="w-5 h-5" />, bg: 'from-red-500/10 to-orange-500/10 hover:border-red-500/30' },
              { label: 'X (Twitter)', handle: '@poojanaik_paint', icon: <Twitter className="w-5 h-5" />, bg: 'from-neutral-800/10 to-neutral-950/10 hover:border-neutral-500/30' }
            ].map((social, idx) => (
              <motion.a
                key={idx}
                whileHover={{ y: -6, scale: 1.03 }}
                href="https://google.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-6 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 rounded-2xl flex flex-col items-center text-center space-y-3 group relative overflow-hidden bg-gradient-to-br ${social.bg} transition-all`}
              >
                <div className="p-3 bg-neutral-50 dark:bg-neutral-950/60 rounded-xl text-neutral-700 dark:text-neutral-300 border border-neutral-200/40 dark:border-neutral-800 group-hover:scale-110 transition-transform">
                  {social.icon}
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold tracking-wider text-neutral-950 dark:text-white uppercase font-mono">{social.label}</h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-light truncate">{social.handle}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* 9. NEWSLETTER SECTION */}
        <div className="mb-24">
          <div className="relative bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-neutral-800 rounded-3xl p-8 sm:p-16 overflow-hidden shadow-2xl text-center">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <span className="text-[10px] font-mono tracking-[0.3em] text-amber-500 uppercase font-bold block">
                NEWSLETTER MEMBERSHIP
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium">
                Stay Connected with Our Gallery
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                Subscribe to receive updates about new artwork collections, exhibitions, and exclusive offers.
              </p>

              <AnimatePresence mode="wait">
                {!newsletterSubscribed ? (
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="flex-grow px-5 py-3.5 bg-neutral-950 text-white rounded-xl border border-neutral-850 focus:outline-none focus:border-amber-500 text-xs sm:text-sm font-light transition-all placeholder:text-neutral-600"
                    />
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-xs sm:text-sm rounded-xl transition-colors shrink-0 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-2.5 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl max-w-md mx-auto text-amber-400 text-xs sm:text-sm font-light"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Welcome! You have successfully registered your exclusive credentials.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 10. CALL-TO-ACTION SECTION */}
        <div>
          <div className="bg-neutral-100 dark:bg-neutral-900/40 border border-neutral-200/40 dark:border-neutral-850 rounded-[40px] p-8 sm:p-16 text-center space-y-6 shadow-xl">
            <span className="text-[10px] font-mono tracking-[0.3em] text-amber-600 dark:text-amber-500 uppercase font-bold block">
              DISCOVER ARTWORK
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-neutral-950 dark:text-white font-medium max-w-2xl mx-auto leading-tight">
              Ready to Find Your Next Masterpiece?
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed font-light">
              Explore our carefully curated collection and discover artwork that inspires your space and your story.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('gallery')}
                className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-full cursor-pointer transition-all flex items-center gap-2"
              >
                <span>Explore Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('gallery')}
                className="px-8 py-3.5 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-850 text-xs font-semibold tracking-widest uppercase rounded-full border border-neutral-200 dark:border-neutral-800 cursor-pointer transition-all"
              >
                Browse Collections
              </motion.button>
            </div>
          </div>
        </div>

      </div>

      {/* 6. LIVE CHET WIDGET - UI & CHAT ENGINE MOCK */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-[calc(100vw-2rem)] max-w-sm sm:w-96 h-[min(480px,calc(100dvh-8rem))] bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 rounded-2xl shadow-2xl overflow-hidden flex flex-col mb-4"
            >
              {/* Header */}
              <div className="p-4 bg-neutral-900 text-white flex justify-between items-center border-b border-neutral-850">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-amber-500 text-neutral-950 flex items-center justify-center font-bold text-xs">
                      AG
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-neutral-900" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-mono tracking-wider">Art Gallery Assistant</h4>
                    <p className="text-[9px] text-green-400 font-mono">Specialists Online</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="p-1 hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Message Feed */}
              <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-neutral-50 dark:bg-neutral-900/20">
                {chatMessages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                      msg.sender === 'user' 
                        ? 'bg-amber-500 text-neutral-950 rounded-tr-none font-medium' 
                        : 'bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 border border-neutral-200/50 dark:border-neutral-850 rounded-tl-none font-light'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[8px] font-mono text-neutral-400 dark:text-neutral-500 mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex flex-col items-start">
                    <div className="p-3 bg-white dark:bg-neutral-900 text-neutral-500 rounded-2xl rounded-tl-none border border-neutral-200/50 dark:border-neutral-850 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                  </div>
                )}
                
                <div ref={chatBottomRef} />
              </div>

              {/* Suggestions */}
              <div className="p-2 border-t border-neutral-200/40 dark:border-neutral-850 bg-neutral-50 dark:bg-neutral-900/40 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
                {[
                  "Artwork Pricing?",
                  "International Shipping?",
                  "Custom Commissions?"
                ].map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => sendChatMessage(sug)}
                    className="px-3 py-1.5 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-[10px] text-neutral-600 dark:text-neutral-300 font-mono rounded-full border border-neutral-200/40 dark:border-neutral-800 cursor-pointer transition-all"
                  >
                    {sug}
                  </button>
                ))}
              </div>

              {/* Input box */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  sendChatMessage();
                }}
                className="p-3 bg-white dark:bg-neutral-950 border-t border-neutral-200/40 dark:border-neutral-850 flex gap-2"
              >
                <input
                  type="text"
                  placeholder="Type your question..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-grow px-4 py-2 bg-neutral-50 dark:bg-neutral-900 text-neutral-950 dark:text-white rounded-xl border border-neutral-200/80 dark:border-neutral-800 focus:outline-none focus:border-amber-500 text-xs"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-lg shadow-amber-500/15"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle Chat Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`p-4 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-full shadow-2xl border border-amber-600/10 flex items-center justify-center cursor-pointer transition-all ${
            isChatOpen ? 'rotate-90 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:bg-neutral-800' : ''
          }`}
          title="Open Chat Support"
        >
          {isChatOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <MessageSquare className="w-5 h-5 stroke-[2.5]" />}
        </motion.button>
      </div>

    </div>
  );
};
