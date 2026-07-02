import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ARTISTS, ARTWORKS } from '../data/artworks';
import { 
  Palette, 
  MapPin, 
  Languages, 
  Sparkles, 
  Award, 
  Compass, 
  Heart, 
  Globe, 
  BookOpen,
  ArrowRight,
  Smile,
  Instagram,
  Twitter,
  Mail,
  ChevronRight,
  ShieldCheck,
  Zap,
  Bookmark
} from 'lucide-react';

export const Artists: React.FC = () => {
  const { navigate } = useApp();
  const artist = ARTISTS[0]; // Pooja Naik

  // Find actual artworks in our fixed catalog belonging to Pooja Naik
  const artistArtworks = ARTWORKS.filter((art) => art.artistId === artist.id);

  // Collections representing Pooja's curated genres
  const collections = [
    { name: "Abstract Collection", description: "Emotional compositions exploring cosmic and musical currents." },
    { name: "Nature Collection", description: "Organic structures, botanical networks, and natural tranquility." },
    { name: "Modern Art Collection", description: "Bold palettes and textured spatial dynamics." },
    { name: "Landscape Paintings", description: "Luminous seascapes, golden-hour skies, and scenic depths." },
    { name: "Minimalist Art", description: "Studies in spacing, simplicity, sumi ink, and meditative silence." },
    { name: "Contemporary Collection", description: "Blending heritage themes with digital and modern mediums." }
  ];

  const funFacts = [
    { icon: "🎨", text: "Inspired by nature and modern design" },
    { icon: "🖼️", text: "Loves exploring different artistic styles" },
    { icon: "🌍", text: "Believes art connects people beyond language and culture" },
    { icon: "✨", text: "Every artwork is selected with attention to quality and creativity" }
  ];

  return (
    <div className="bg-neutral-50 dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-300 pb-0 font-sans relative overflow-hidden" id="meet-the-artist-page">
      
      {/* Decorative background elements */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-orange-500/5 dark:bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="relative py-20 sm:py-28 border-b border-neutral-200/60 dark:border-neutral-900 bg-gradient-to-b from-neutral-100/50 via-neutral-50 to-transparent dark:from-neutral-900/40 dark:via-neutral-950/20 dark:to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Beautiful portrait wrapper */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="relative group w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white dark:border-neutral-900 shadow-2xl transition-transform duration-500">
                {/* Gold outer animated ring */}
                <div className="absolute -inset-0.5 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 opacity-30 blur-sm group-hover:opacity-70 transition duration-500" />
                
                <img
                  src={artist.photo}
                  alt={artist.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover relative rounded-full z-10 transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay card */}
                <div className="absolute inset-0 z-25 bg-gradient-to-t from-neutral-950/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Social Handles */}
              <div className="flex space-x-3 mt-6 relative z-10">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-amber-600 dark:hover:text-amber-400 rounded-full border border-neutral-200/50 dark:border-neutral-800 shadow-xs transition-all hover:-translate-y-1"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-amber-600 dark:hover:text-amber-400 rounded-full border border-neutral-200/50 dark:border-neutral-800 shadow-xs transition-all hover:-translate-y-1"
                  title="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a 
                  href="mailto:hello@artgallery.com" 
                  className="p-3 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-amber-600 dark:hover:text-amber-400 rounded-full border border-neutral-200/50 dark:border-neutral-800 shadow-xs transition-all hover:-translate-y-1"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Right: Intro & Biography Letter */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200/30 text-amber-700 dark:text-amber-400 text-[10px] font-mono tracking-widest uppercase font-semibold"
              >
                <Sparkles className="w-3 h-3" />
                <span>MEET THE ARTIST</span>
              </motion.div>

              <div className="space-y-2">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-serif text-4xl sm:text-5xl lg:text-6xl text-neutral-950 dark:text-white font-medium tracking-tight"
                >
                  Pooja Naik
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-sm font-mono tracking-[0.2em] text-amber-600 dark:text-amber-500 uppercase font-semibold"
                >
                  Artist • Creative Designer • Curator
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="font-sans text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-light leading-relaxed space-y-4"
              >
                <p>
                  Art, to me, is more than just visual expression—it is a way of telling stories, capturing emotions, and creating meaningful connections. Every piece in this gallery has been carefully selected to reflect creativity, imagination, and timeless beauty.
                </p>
                <p>
                  My passion lies in exploring different artistic styles, from contemporary and abstract compositions to nature-inspired and modern artworks. I believe that every artwork has the power to transform a space and evoke unique emotions in those who experience it.
                </p>
                <p>
                  This gallery was created to provide art lovers with a carefully curated collection that celebrates creativity, craftsmanship, and artistic excellence. Whether you're discovering art for the first time or expanding your collection, I hope each piece inspires you in its own unique way.
                </p>
                <p className="font-serif italic text-neutral-800 dark:text-neutral-200 text-base sm:text-lg pt-2 border-l-2 border-amber-500 pl-4">
                  Thank you for visiting my gallery and being part of this creative journey.
                </p>
              </motion.div>

              {/* Fast navigation CTAs */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <button
                  onClick={() => navigate('gallery')}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-xl cursor-pointer transition-all duration-300 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 flex items-center space-x-2"
                >
                  <span>Explore Gallery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => navigate('contact')}
                  className="px-6 py-3 border border-neutral-300 hover:border-amber-500 dark:border-neutral-800 dark:hover:border-amber-400 bg-white hover:bg-amber-50/10 dark:bg-neutral-900 text-neutral-800 dark:text-white text-xs font-semibold tracking-widest uppercase rounded-xl cursor-pointer transition-colors"
                >
                  Contact For Commission
                </button>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* MAIN DETAILS SECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 space-y-24">
        
        {/* 2. ARTIST INFORMATION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card: Specialization */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="p-8 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/50 dark:border-neutral-850 shadow-xl shadow-neutral-100/10 dark:shadow-none flex flex-col space-y-4 group transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/20 shadow-inner group-hover:scale-110 transition-transform">
              <Palette className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase font-semibold block">FOCUS & STUDY</span>
              <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white">Specialization</h3>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Contemporary Art, Abstract Art, Digital Art compositions with mixed materials.
            </p>
          </motion.div>

          {/* Card: Experience */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="p-8 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/50 dark:border-neutral-850 shadow-xl shadow-neutral-100/10 dark:shadow-none flex flex-col space-y-4 group transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/20 shadow-inner group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase font-semibold block">CAREER DRIVE</span>
              <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white">Experience</h3>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Passionate about art and creative design. Curated premium physical and interactive digital platforms.
            </p>
          </motion.div>

          {/* Card: Location */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="p-8 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/50 dark:border-neutral-850 shadow-xl shadow-neutral-100/10 dark:shadow-none flex flex-col space-y-4 group transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/20 shadow-inner group-hover:scale-110 transition-transform">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase font-semibold block">RESIDENCE COORDS</span>
              <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white">Location</h3>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Atelier base situated in Maharashtra, India. Coordinating works globally.
            </p>
          </motion.div>

          {/* Card: Languages */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            className="p-8 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/50 dark:border-neutral-850 shadow-xl shadow-neutral-100/10 dark:shadow-none flex flex-col space-y-4 group transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/20 shadow-inner group-hover:scale-110 transition-transform">
              <Languages className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase font-semibold block">LINGUAL ABILITY</span>
              <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white">Languages</h3>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              English, Hindi, and Marathi. Connecting easily with collectors across cultures.
            </p>
          </motion.div>

        </div>

        {/* 3. ARTISTIC PHILOSOPHY */}
        <div className="relative">
          <div className="absolute inset-0 bg-neutral-900/5 dark:bg-white/5 rounded-[40px] blur-xl pointer-events-none" />
          <motion.div 
            whileHover={{ scale: 1.005 }}
            className="relative bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-850 rounded-[40px] p-8 sm:p-16 text-center space-y-6 overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex justify-center text-amber-500">
              <BookOpen className="w-8 h-8 animate-pulse" />
            </div>

            <span className="text-[10px] font-mono tracking-[0.3em] text-amber-500 uppercase font-bold block">
              ARTISTIC PHILOSOPHY
            </span>

            <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl text-neutral-100 italic leading-relaxed max-w-4xl mx-auto font-light">
              "Art has the ability to communicate what words cannot. Every artwork tells a story, captures a moment, and inspires a new perspective. My goal is to create and curate pieces that bring beauty, emotion, and creativity into everyday life."
            </blockquote>

            <div className="w-16 h-[1px] bg-amber-500/45 mx-auto" />

            <cite className="block text-xs font-mono tracking-widest text-neutral-400 uppercase not-italic">
              — POOJA NAIK
            </cite>
          </motion.div>
        </div>

        {/* 4. FEATURED COLLECTIONS */}
        <div className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-bold block">
              CREATIVE VENTURES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 dark:text-white font-medium">
              Featured Collections
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light max-w-md mx-auto">
              Our gallery structures pieces across specialized collections celebrating different artistic style explorations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((col, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                onClick={() => navigate('gallery')}
                className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 rounded-2xl flex flex-col justify-between group cursor-pointer transition-all shadow-xs"
              >
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-mono text-xs font-bold border border-amber-500/25">
                    {idx + 1}
                  </div>
                  <h3 className="font-serif text-base font-medium text-neutral-950 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
                    {col.description}
                  </p>
                </div>
                
                <div className="flex items-center text-amber-600 dark:text-amber-500 text-[10px] font-mono font-bold uppercase tracking-wider pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Browse Category →</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 5. ACHIEVEMENTS & CREDENTIALS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Achievements text */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-bold block">
              ESTEEMED MILESTONES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 dark:text-white font-medium">
              Career Achievements
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              Dedicated to promoting fine art appreciation, bringing traditional Indian heritage themes to digital curation and modern environments.
            </p>

            <div className="space-y-4 pt-2">
              {[
                "Curated a premium online art gallery experience for fine art lovers.",
                "Passionate about blending classical hands-on brush stroke creativity with modern digital design standards.",
                "Dedicated to promoting artistic appreciation through a highly immersive, beautiful online portfolio platform."
              ].map((achievement, idx) => (
                <div key={idx} className="flex gap-3 items-start text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                  <div className="p-1 rounded-full bg-amber-50 dark:bg-neutral-800 text-amber-600 dark:text-amber-400 shrink-0">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <p className="font-light leading-relaxed">{achievement}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Artwork highlight counter widget */}
          <div className="lg:col-span-6 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 p-8 sm:p-10 rounded-3xl relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
            
            <h3 className="font-serif text-lg font-medium text-neutral-950 dark:text-white mb-6">Gallery In-Stock Highlights</h3>
            
            <div className="grid grid-cols-2 gap-6 mb-8 text-center sm:text-left">
              <div className="p-4 bg-neutral-50 dark:bg-neutral-950 rounded-2xl border border-neutral-100 dark:border-neutral-850/60">
                <span className="block font-serif text-3xl font-bold text-amber-600 dark:text-amber-400">{artistArtworks.length}</span>
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Original Masters</span>
              </div>
              <div className="p-4 bg-neutral-50 dark:bg-neutral-950 rounded-2xl border border-neutral-100 dark:border-neutral-850/60">
                <span className="block font-serif text-3xl font-bold text-amber-600 dark:text-amber-400">24k</span>
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">Gold Leaf Accents</span>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[9px] font-mono tracking-widest text-neutral-400 uppercase block font-semibold">Featured Originals In-Stock</span>
              {artistArtworks.map((art) => (
                <div 
                  key={art.id}
                  onClick={() => navigate('artwork-details', art.id)}
                  className="flex items-center justify-between p-3.5 bg-neutral-50 dark:bg-neutral-950 hover:bg-amber-50/50 dark:hover:bg-neutral-800/40 rounded-xl border border-neutral-100 dark:border-neutral-850/60 cursor-pointer transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-md overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                      <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="font-serif text-xs font-medium italic text-neutral-950 dark:text-white">{art.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400">${art.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 6. FUN FACTS SECTIONS */}
        <div className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-bold block">
              BEHIND THE BRUSH
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 dark:text-white font-medium">
              Fun Facts About Pooja
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light max-w-md mx-auto">
              A brief personal snapshot behind her creative visual identity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {funFacts.map((fact, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6, scale: 1.03 }}
                className="p-6 bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 rounded-2xl text-center space-y-3 shadow-xs flex flex-col items-center justify-center relative overflow-hidden"
              >
                <div className="text-3xl filter drop-shadow-sm mb-1">{fact.icon}</div>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed max-w-[200px]">
                  {fact.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 7. CONNECT WITH ME CALL TO ACTION */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-amber-500/10 rounded-3xl blur-2xl pointer-events-none" />
          <div className="relative bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-850 rounded-3xl p-8 sm:p-12 md:p-16 text-center space-y-6 shadow-xl">
            
            <span className="text-[10px] font-mono tracking-[0.3em] text-amber-600 dark:text-amber-500 uppercase font-bold block">
              ESTABLISH COMMUNICATION
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-950 dark:text-white font-medium tracking-tight">
              Connect With Me
            </h2>

            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed max-w-xl mx-auto">
              Feel free to explore the gallery, discover your favorite artwork, and connect through the contact page for any inquiries or collaborations. Thank you for supporting creativity and appreciating the beauty of art.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={() => navigate('gallery')}
                className="px-8 py-4 bg-neutral-950 hover:bg-neutral-850 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-xl cursor-pointer transition-colors"
              >
                Browse Masterworks
              </button>
              <button
                onClick={() => navigate('contact')}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-semibold tracking-widest uppercase rounded-xl cursor-pointer transition-all shadow-lg shadow-amber-500/15"
              >
                Reach Out Today
              </button>
            </div>
            
          </div>
        </div>

      </section>

    </div>
  );
};
