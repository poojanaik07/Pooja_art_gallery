import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ARTWORKS, ARTISTS } from '../data/artworks';
import { ArtworkCard } from '../components/ArtworkCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { Newsletter } from '../components/Newsletter';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight, ShieldCheck, Compass, Heart } from 'lucide-react';
import { IMAGES } from '../data/images';

const HERO_SLIDES = [
  {
    image: IMAGES.mysticLotus,
    title: 'Mystic Lotus of Mumbai',
    subtitle: 'By Pooja Naik',
    description: 'An elegant fine art oil masterpiece of a glowing mystical lotus flower floating on sacred dark waters, with real 24k gold leaf accents.'
  },
  {
    image: IMAGES.eternalRaga,
    title: 'Eternal Raga of Varanasi',
    subtitle: 'By Pooja Naik',
    description: 'An abstract depiction of Indian classical music ragas, blending rich warm tones of sunset orange, deep crimson, and shimmering gold.'
  },
  {
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=2000&q=80',
    title: 'Whispers of the Cosmos',
    subtitle: 'By Pooja Naik',
    description: 'An elite seasonal curation showcasing fluid kinetic movement and 24k gold leaf details.'
  }
];

export const Home: React.FC = () => {
  const { navigate, setSearchQuery } = useApp();
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const featuredArtworks = ARTWORKS.slice(0, 3); // Take first 3 masterpieces
  const spotlightArtist = ARTISTS[0]; // Elena Rostova

  const testimonials = [
    {
      quote: 'The level of curation at POOJA is unparalleled. Acquired "Symphony of the Golden Hour", and the physical rendering, detailing, and white-glove packaging was flawlessly executed.',
      author: 'Lord Anthony Sterling',
      role: 'Private Art Collector',
      location: 'London'
    },
    {
      quote: 'POOJA represents the vanguard of modern fine art. Their roster of resident artists blends classical technical mastery with modern philosophical vision seamlessly.',
      author: 'Dr. Vivienne Rousseau',
      role: 'Art Historian & Advisor',
      location: 'Paris'
    },
    {
      quote: 'Takahashi’s Minimalist cement matrix piece looks sensational in our penthouse. POOJA provided a wonderful private consultation that guided our collection perfectly.',
      author: 'Christopher & Clara Mercer',
      role: 'Mercer Estate & Design',
      location: 'New York'
    }
  ];

  const handleCollectionClick = (category: string) => {
    setSearchQuery('');
    navigate('gallery');
    setTimeout(() => {
      const categoryBtn = document.getElementById(`filter-btn-${category}`);
      if (categoryBtn) {
        categoryBtn.click();
      }
    }, 100);
  };

  // Motion variants for clean staggered reveals
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="flex flex-col bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 transition-colors duration-300 overflow-hidden">
      
      {/* 1. Full-Screen Hero Slider Section */}
      <section className="relative h-[calc(100dvh-80px)] min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] w-full overflow-hidden bg-neutral-950 flex items-center justify-center">
        {/* Background Slide Image with Crossfade */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.55, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${HERO_SLIDES[activeSlide].image})` }}
            />
          </AnimatePresence>
          {/* Ambient Dark Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-neutral-950/60" />
        </div>

        {/* Content Wrapper */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center sm:text-left">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1 bg-white/10 backdrop-blur-md text-[10px] uppercase tracking-[0.2em] font-mono text-amber-400 rounded-full border border-white/10 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Winter Exhibition 2026</span>
            </motion.div>

            {/* Slide Details with staggered transition */}
            <div className="min-h-[10rem] sm:h-56 flex flex-col justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
                    exit: { opacity: 0, transition: { duration: 0.3 } }
                  }}
                >
                  <motion.p 
                    variants={{
                      hidden: { opacity: 0, y: 15 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                    className="text-amber-500 font-mono text-xs tracking-widest uppercase mb-2"
                  >
                    {HERO_SLIDES[activeSlide].subtitle}
                  </motion.p>
                  <motion.h1 
                    variants={{
                      hidden: { opacity: 0, y: 25 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide font-medium leading-tight mb-4"
                  >
                    {HERO_SLIDES[activeSlide].title}
                  </motion.h1>
                  <motion.p 
                    variants={{
                      hidden: { opacity: 0, y: 15 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                    className="text-sm text-neutral-300 font-light leading-relaxed max-w-lg"
                  >
                    {HERO_SLIDES[activeSlide].description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, type: 'spring', stiffness: 100 }}
              className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center sm:justify-start"
            >
              <button
                onClick={() => navigate('gallery')}
                className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white text-xs tracking-widest uppercase font-semibold rounded-full shadow-lg hover:shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Browse Exhibition</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('about')}
                className="w-full sm:w-auto px-8 py-4 border border-white/30 hover:border-white bg-white/5 hover:bg-white/10 text-white text-xs tracking-widest uppercase font-semibold rounded-full active:scale-95 transition-all cursor-pointer"
              >
                Our Curatorial Philosophy
              </button>
            </motion.div>
          </div>
        </div>

        {/* Carousel Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex space-x-3">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeSlide === idx ? 'bg-amber-500 w-8' : 'bg-white/40 hover:bg-white/70'
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Slider Navigation Arrows with Hover Effect */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 p-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 text-white rounded-full z-10 transition-all duration-300 hidden md:block hover:scale-110 cursor-pointer"
          title="Previous masterpiece"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 p-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 text-white rounded-full z-10 transition-all duration-300 hidden md:block hover:scale-110 cursor-pointer"
          title="Next masterpiece"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </section>

      {/* 2. Gallery Introduction Block */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="lg:col-span-5 space-y-6"
        >
          <motion.span variants={itemVariants} className="font-mono text-xs text-amber-600 dark:text-amber-500 uppercase tracking-[0.2em] font-semibold block">
            ESTABLISHED 1998
          </motion.span>
          <motion.h2 variants={itemVariants} className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white tracking-wide font-medium leading-tight">
            A Sanctuary of Form, Shadow, and Meditative Presence.
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
            POOJA presents a solo catalog of magnificent fine art compositions by Indian contemporary artist Pooja Naik. Each painting, whether a heavy textured oil, rich mixed media, or shimmering gold leaf on linen canvas, is crafted with deep spiritual intention and cultural inspiration.
          </motion.p>
          <motion.p variants={itemVariants} className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
            Every physical painting in this exclusive personal showcase is unique and completely authentic. We provide a fully insured white-glove concierge service that handles crated delivery, secure assembly, and professional lighting consultation worldwide.
          </motion.p>
          <motion.div variants={itemVariants} className="pt-2">
            <button
              onClick={() => navigate('about')}
              className="px-6 py-3.5 border border-neutral-300 dark:border-neutral-700 hover:border-amber-500 dark:hover:border-amber-500 text-neutral-800 dark:text-neutral-200 hover:text-amber-600 dark:hover:text-amber-400 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Discover Our Heritage
            </button>
          </motion.div>
        </motion.div>

        {/* Decorative Art Display Collage with staggered rise heights */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg border border-neutral-100 dark:border-neutral-800 group cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80"
              alt="Art exhibition space"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
            />
            <div className="absolute inset-0 bg-neutral-950/10 group-hover:bg-neutral-950/0 transition-all duration-500" />
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transition-transform duration-[1000ms] ease-out pointer-events-none" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 130 }}
            whileInView={{ opacity: 1, y: 50 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: 42, scale: 1.02 }}
            className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border border-neutral-100 dark:border-neutral-800 group cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80"
              alt="Art curation detail"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80';
              }}
            />
            <div className="absolute inset-0 bg-neutral-950/10 group-hover:bg-neutral-950/0 transition-all duration-500" />
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transition-transform duration-[1000ms] ease-out pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* 3. Featured Masterpieces Section */}
      <section className="py-24 bg-neutral-50/50 dark:bg-neutral-850/20 border-y border-neutral-100 dark:border-neutral-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-mono text-xs text-amber-600 dark:text-amber-500 uppercase tracking-[0.2em] font-semibold">
                CURATORS CHOICE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-1">
                Featured Artworks
              </h2>
            </motion.div>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={() => navigate('gallery')}
              className="mt-4 sm:mt-0 text-xs font-semibold tracking-widest uppercase text-amber-600 dark:text-amber-500 hover:text-amber-700 dark:hover:text-amber-400 transition-colors cursor-pointer flex items-center space-x-1 hover:translate-x-1.5 transition-transform"
            >
              <span>Examine All Masterpieces</span>
              <span>→</span>
            </motion.button>
          </div>

          {/* Artwork Grid with orchestrated staggered load */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredArtworks.map((art) => (
              <ArtworkCard key={art.id} artwork={art} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Curated Pathways (Collections Section) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-amber-600 dark:text-amber-500 uppercase tracking-[0.2em] font-semibold block"
          >
            VISITOR GUIDE
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-1"
          >
            Browse Curation Routes
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-neutral-500 max-w-md mx-auto mt-3 font-light leading-relaxed"
          >
            Select a tailored curatorial path to browse artworks belonging to a specific artistic movement.
          </motion.p>
        </div>

        {/* Collections Matrix with staggered animations */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            {
              category: 'Abstract',
              image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=500&q=80',
              tagline: 'Expressionist textures & kinetics'
            },
            {
              category: 'Minimalism',
              image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=500&q=80',
              tagline: 'Geometric spaces & tranquility'
            },
            {
              category: 'Surrealism',
              image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=500&q=80',
              tagline: 'Bio-architecture & dreamscapes'
            },
            {
              category: 'Classical',
              image: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=500&q=80',
              tagline: 'Chiaroscuro & amber glazed oils'
            }
          ].map((col, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.025,
                boxShadow: "0 20px 40px -15px rgba(197, 160, 89, 0.2)"
              }}
              transition={{ 
                type: "spring", 
                stiffness: 140, 
                damping: 18 
              }}
              className="relative aspect-square rounded-3xl overflow-hidden border border-neutral-150/80 dark:border-neutral-800 shadow-sm hover:shadow-2xl cursor-pointer group hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-colors duration-500"
              onClick={() => handleCollectionClick(col.category)}
              id={`collection-item-${col.category}`}
            >
              <img
                src={col.image}
                alt={col.category}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-108 opacity-85 dark:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/20 to-neutral-950/40" />
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transition-transform duration-[1000ms] ease-out pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 flex flex-col">
                <span className="font-serif text-lg font-medium text-white group-hover:text-amber-400 transition-colors duration-300">
                  {col.category}
                </span>
                <span className="text-[10px] text-neutral-300 font-mono mt-0.5 tracking-wider font-light">
                  {col.tagline}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 5. Artist Spotlight Section */}
      <section className="py-24 bg-neutral-950 text-white overflow-hidden relative">
        {/* Background mesh element */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4"
          >
            <span className="font-mono text-xs text-amber-500 uppercase tracking-[0.2em] font-semibold">
              ARTIST SPOTLIGHT
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-wide mt-2 mb-6 leading-tight">
              About The Artist
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed mb-6">
              POOJA is proud to showcase the exclusive fine art collection of Pooja Naik. Each majestic canvas represents her personal search for harmony, capturing Indian spiritual heritage and the visual beauty of classical ragas.
            </p>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed mb-8">
              Read my biography, discover my creative process, and browse my specific painting catalog.
            </p>
            <button
              onClick={() => navigate('artists')}
              className="px-6 py-3.5 border border-neutral-800 hover:border-amber-500 text-neutral-300 hover:text-white rounded-full text-xs font-semibold tracking-widest uppercase transition-all hover:scale-105 active:scale-95 duration-300 cursor-pointer flex items-center space-x-2"
            >
              <span>View My Story & Biography</span>
              <ArrowRight className="w-4 h-4 text-amber-500" />
            </button>
          </motion.div>

          {/* Premium Animated Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ 
              y: -5,
              borderColor: "rgba(197, 160, 89, 0.3)",
              boxShadow: "0 25px 50px -12px rgba(197, 160, 89, 0.12)"
            }}
            className="lg:col-span-8 bg-neutral-900 border border-neutral-850 p-8 sm:p-12 rounded-3xl flex flex-col sm:flex-row items-center gap-8 relative transition-all duration-500 group cursor-pointer"
          >
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 transition-transform duration-[1200ms] ease-out pointer-events-none" />

            <div className="w-40 h-40 rounded-full overflow-hidden shrink-0 border-2 border-neutral-800 shadow-md group-hover:border-amber-500/40 transition-colors duration-500">
              <img
                src={spotlightArtist.photo}
                alt={spotlightArtist.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-108"
              />
            </div>
            
            <div className="flex-grow">
              <span className="text-[10px] font-mono tracking-widest text-amber-500 uppercase block mb-1">
                {spotlightArtist.style}
              </span>
              <h3 className="font-serif text-2xl font-medium text-white mb-2 group-hover:text-amber-400 transition-colors">
                {spotlightArtist.name}
              </h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed mb-4 line-clamp-3">
                {spotlightArtist.bio}
              </p>
              <div className="text-xs text-neutral-500 italic font-mono mb-4">
                "National Lalit Kala Award Winner, India"
              </div>
              <button
                onClick={() => navigate('artists')}
                className="text-xs font-semibold uppercase tracking-wider text-amber-500 hover:text-amber-400 cursor-pointer transition-colors"
              >
                Read My Story & Biography →
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-amber-600 dark:text-amber-500 uppercase tracking-[0.2em] font-semibold block"
          >
            TESTIMONIALS
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white mt-1"
          >
            Collector Experiences
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <TestimonialCard
              key={idx}
              quote={test.quote}
              author={test.author}
              role={test.role}
              location={test.location}
            />
          ))}
        </div>
      </section>

      {/* 7. Call To Action (Luxury acquisition banner) */}
      <section className="py-24 relative bg-neutral-900 border-t border-neutral-850 text-center text-white overflow-hidden" id="cta-section">
        {/* Background Ambient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.12),transparent_60%)]" />
        
        <div className="max-w-3xl mx-auto px-4 relative z-10 flex flex-col items-center">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <Heart className="w-8 h-8 text-amber-500 mb-6" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide text-white mb-4 leading-tight"
          >
            Acquire a Legacy Piece
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="font-sans text-xs sm:text-sm text-neutral-400 font-light leading-relaxed max-w-md mb-8"
          >
            Each physical masterpiece is packaged inside certified white-glove wood crates and is fully insured. Speak with our private atelier concierge today.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-sm"
          >
            <button
              onClick={() => navigate('gallery')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-neutral-900 text-xs font-semibold tracking-widest uppercase rounded-full hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer shadow-md"
            >
              Browse Gallery Masterpieces
            </button>
            <button
              onClick={() => navigate('contact')}
              className="w-full sm:w-auto px-8 py-3.5 border border-neutral-700 hover:border-amber-500 text-neutral-300 hover:text-amber-400 rounded-full text-xs font-semibold tracking-widest uppercase active:scale-95 transition-all cursor-pointer"
            >
              Contact Curators
            </button>
          </motion.div>
        </div>
      </section>

      {/* 8. Newsletter Section */}
      <Newsletter />

    </div>
  );
};
