import React from 'react';
import { motion } from 'motion/react';
import { Palette, Heart, Sparkles, BookOpen, User, Mail, Award, Landmark } from 'lucide-react';
import { IMAGES } from '../data/images';

export const About: React.FC = () => {
  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-300 pb-24 font-sans">
      
      {/* Editorial Header */}
      <div className="py-24 bg-neutral-50 dark:bg-neutral-900/30 border-b border-neutral-100 dark:border-neutral-900 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neutral-50/50 dark:to-neutral-950/20 pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <span className="text-[10px] font-mono tracking-[0.3em] text-amber-600 dark:text-amber-500 uppercase font-bold block mb-3">
            THE CREATOR & GALLERY
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-neutral-900 dark:text-white font-normal tracking-tight mt-1 mb-6 leading-tight">
            Our Story & Vision
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light max-w-xl mx-auto leading-relaxed">
            Discover the passion, culture, and artistic excellence behind this premium digital art gallery, crafted with deep spiritual intention and modern elegance.
          </p>
        </div>
      </div>

      {/* About the Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center space-x-3">
              <span className="w-8 h-[1px] bg-amber-500"></span>
              <span className="text-[11px] font-mono tracking-[0.2em] text-amber-600 dark:text-amber-400 uppercase font-bold">
                About the Gallery
              </span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white leading-tight font-medium">
              A Space to Celebrate Creativity & Imagination
            </h2>
            
            <div className="text-neutral-600 dark:text-neutral-400 font-light text-sm sm:text-base space-y-5 leading-relaxed">
              <p>
                Welcome to my Art Gallery, a space created to celebrate creativity, imagination, and artistic expression. Every artwork displayed here has been carefully curated to inspire emotions, tell unique stories, and bring beauty into everyday life. Whether you are an art collector, an interior design enthusiast, or someone who simply appreciates creativity, this gallery offers a timeless collection of artworks for every taste.
              </p>
              <p>
                Our mission is to make art more accessible while showcasing pieces that reflect passion, culture, and originality. Each artwork is presented with attention to detail, allowing visitors to explore its story before making a purchase.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <div className="p-5 bg-neutral-50 dark:bg-neutral-900/40 rounded-2xl border border-neutral-150/40 dark:border-neutral-850">
                <Palette className="w-5 h-5 text-amber-500 mb-3" />
                <h4 className="text-xs font-mono font-bold tracking-wider text-neutral-900 dark:text-white uppercase">Pure Originality</h4>
                <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed font-light">Each piece represents sincere passion and unique artistic vision.</p>
              </div>
              <div className="p-5 bg-neutral-50 dark:bg-neutral-900/40 rounded-2xl border border-neutral-150/40 dark:border-neutral-850">
                <Heart className="w-5 h-5 text-amber-500 mb-3" />
                <h4 className="text-xs font-mono font-bold tracking-wider text-neutral-900 dark:text-white uppercase">Emotional Connection</h4>
                <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed font-light">Artworks chosen to elevate, inspire, and harmonize your private space.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="w-full max-w-md relative group">
              {/* Outer decorative shadow/border */}
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-500/10 to-amber-500/0 rounded-[32px] blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              
              <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl border border-neutral-150 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3">
                <div className="w-full h-full rounded-[16px] overflow-hidden border border-neutral-200/60 dark:border-neutral-850">
                  <img 
                    src={IMAGES.mysticLotus} 
                    alt="Mystic Lotus of Mumbai by Pooja Naik" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>
              </div>
              
              {/* Overlay card */}
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 p-4 rounded-2xl shadow-xl max-w-[220px] hidden sm:block">
                <p className="text-[9px] font-mono text-amber-600 uppercase tracking-widest font-bold">Featured Artwork</p>
                <p className="text-xs font-serif text-neutral-900 dark:text-white mt-1">Mystic Lotus of Mumbai</p>
                <p className="text-[10px] text-neutral-500 font-light mt-0.5">By Pooja Naik</p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* About Me Section */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-900/20 border-y border-neutral-100 dark:border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative flex justify-center"
            >
              <div className="w-full max-w-sm relative group">
                {/* Decorative background accent frame */}
                <div className="absolute -inset-3 bg-neutral-200/50 dark:bg-neutral-800/40 rounded-[32px] transform translate-x-3 translate-y-3 -z-10 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
                
                <div className="aspect-[4/5] rounded-[24px] overflow-hidden shadow-2xl border-4 border-white dark:border-neutral-900 bg-neutral-100 dark:bg-neutral-900">
                  <img 
                    src={IMAGES.artistPooja} 
                    alt="Pooja Naik" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -top-4 -right-4 bg-amber-500 text-white px-4 py-2.5 rounded-2xl shadow-xl hidden sm:flex items-center space-x-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Artist & Developer</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[1px] bg-amber-500"></span>
                <span className="text-[11px] font-mono tracking-[0.2em] text-amber-600 dark:text-amber-400 uppercase font-bold">
                  Meet the Developer & Artist
                </span>
              </div>
              
              <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white leading-tight font-medium">
                Pooja Naik
              </h2>
              
              <div className="text-neutral-600 dark:text-neutral-400 font-light text-sm sm:text-base space-y-5 leading-relaxed">
                <p>
                  Hello, I'm <strong className="font-medium text-neutral-900 dark:text-white">Pooja Naik</strong>, the creator of this Art Gallery website. I am passionate about designing beautiful digital experiences and creating websites that combine creativity with modern technology. This project reflects my interest in elegant user interfaces, responsive web design, and interactive user experiences.
                </p>
                <p>
                  I believe that art has the power to inspire, connect people, and transform spaces. Through this gallery, I wanted to create a premium online platform where visitors can explore carefully selected artworks in a simple, immersive, and enjoyable way.
                </p>
                <p>
                  Thank you for visiting my gallery. I hope you enjoy exploring the collection and find a piece that speaks to you.
                </p>
              </div>

              <div className="pt-6 flex flex-wrap gap-6 border-t border-neutral-200/55 dark:border-neutral-800">
                <div className="flex items-center space-x-2.5 text-xs font-mono text-neutral-500">
                  <User className="w-4 h-4 text-amber-500" />
                  <span>Pooja Naik</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs font-mono text-neutral-500">
                  <BookOpen className="w-4 h-4 text-amber-500" />
                  <span>Interactive Portfolio</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs font-mono text-neutral-500">
                  <Mail className="w-4 h-4 text-amber-500" />
                  <span>hello@artgallery.com</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Gallery Values & Standards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <span className="text-[10px] font-mono tracking-[0.25em] text-neutral-400 dark:text-neutral-500 uppercase font-semibold">Our Standards</span>
          <h2 className="font-serif text-3xl text-neutral-900 dark:text-white font-medium mt-1">Professional Excellence</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.015, boxShadow: "0 20px 40px -15px rgba(197, 160, 89, 0.1)" }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="p-8 bg-neutral-50/50 dark:bg-neutral-900/10 border border-neutral-150/40 dark:border-neutral-850 rounded-2xl space-y-4 hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all duration-500 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-amber-50 dark:bg-neutral-900/80 text-amber-600 rounded-full flex items-center justify-center border border-amber-200/30 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-medium text-neutral-900 dark:text-white group-hover:text-amber-500 transition-colors duration-300">Curatorial Integrity</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              We catalog works of verified technical discipline, ensuring each original painting holds profound composition value.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.015, boxShadow: "0 20px 40px -15px rgba(197, 160, 89, 0.1)" }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="p-8 bg-neutral-50/50 dark:bg-neutral-900/10 border border-neutral-150/40 dark:border-neutral-850 rounded-2xl space-y-4 hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all duration-500 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-amber-50 dark:bg-neutral-900/80 text-amber-600 rounded-full flex items-center justify-center border border-amber-200/30 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-medium text-neutral-900 dark:text-white group-hover:text-amber-500 transition-colors duration-300">Absolute Authenticity</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              Every canvas is fully documented, guaranteeing absolute authenticity and physical tracking from the artist's studio.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.015, boxShadow: "0 20px 40px -15px rgba(197, 160, 89, 0.1)" }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
            className="p-8 bg-neutral-50/50 dark:bg-neutral-900/10 border border-neutral-150/40 dark:border-neutral-850 rounded-2xl space-y-4 hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all duration-500 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-amber-50 dark:bg-neutral-900/80 text-amber-600 rounded-full flex items-center justify-center border border-amber-200/30 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
              <Landmark className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-medium text-neutral-900 dark:text-white group-hover:text-amber-500 transition-colors duration-300">Spatial Integration</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              We understand fine art requires careful spatial design. We guide collectors on lighting, acoustics, and secure mounting.
            </p>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

