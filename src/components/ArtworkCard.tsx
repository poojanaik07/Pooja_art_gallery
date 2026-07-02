import React, { useState, useEffect } from 'react';
import { Artwork } from '../types';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { Eye, DollarSign, Tag, CheckCircle, XCircle } from 'lucide-react';
import { FALLBACK_ARTWORK } from '../data/images';

interface ArtworkCardProps {
  artwork: Artwork;
}

export const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork }) => {
  const { navigate } = useApp();
  
  const DEFAULT_ARTWORK_IMAGE = FALLBACK_ARTWORK;
  const [imgSrc, setImgSrc] = useState(artwork.image || DEFAULT_ARTWORK_IMAGE);

  useEffect(() => {
    setImgSrc(artwork.image || DEFAULT_ARTWORK_IMAGE);
  }, [artwork.image]);

  const handleDetailsClick = () => {
    navigate('artwork-details', artwork.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgba(197, 160, 89, 0.15)"
      }}
      transition={{ 
        type: "spring",
        stiffness: 120,
        damping: 18
      }}
      className="group relative flex flex-col justify-between bg-white dark:bg-neutral-900 border border-neutral-150/80 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all duration-500"
      id={`artwork-card-${artwork.id}`}
    >
      
      {/* Artwork Image Wrapper */}
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100 dark:bg-neutral-950">
        <img
          src={imgSrc}
          alt={artwork.title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
          id={`artwork-img-${artwork.id}`}
          onError={() => setImgSrc(DEFAULT_ARTWORK_IMAGE)}
        />

        {/* Shimmer / Glare Sweep effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 transition-transform duration-[1000ms] ease-out pointer-events-none z-15" />

        {/* Availability Badge */}
        <div className="absolute top-4 left-4 z-10">
          {artwork.availability ? (
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md text-[9px] font-mono uppercase tracking-widest font-semibold text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-200/50 dark:border-emerald-900/50 shadow-xs">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse mr-1"></span>
              Available
            </span>
          ) : (
            <span className="inline-flex items-center space-x-1 px-3 py-1 bg-neutral-900/95 dark:bg-neutral-950/95 backdrop-blur-md text-[9px] font-mono uppercase tracking-widest font-semibold text-neutral-400 dark:text-neutral-500 rounded-full border border-neutral-800 dark:border-neutral-800 shadow-xs">
              Acquired
            </span>
          )}
        </div>

        {/* Category tag */}
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-flex items-center px-2.5 py-1 bg-neutral-950/50 backdrop-blur-md text-[9px] font-mono uppercase tracking-widest text-white/95 rounded-full border border-white/5">
            {artwork.category}
          </span>
        </div>

        {/* Hover glassmorphic actions overlay */}
        <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
          <button
            onClick={handleDetailsClick}
            className="px-6 py-2.5 bg-white text-neutral-900 text-xs tracking-widest uppercase font-semibold rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center space-x-2 hover:bg-neutral-100 hover:scale-105 active:scale-95 cursor-pointer"
            id={`btn-view-${artwork.id}`}
          >
            <Eye className="w-3.5 h-3.5 text-amber-600" />
            <span>View Masterpiece</span>
          </button>
        </div>
      </div>

      {/* Artwork Info Details */}
      <div className="p-6 flex flex-col flex-grow justify-between bg-white dark:bg-neutral-900">
        <div>
          {/* Artist and Medium */}
          <p className="text-[10px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-1">
            {artwork.artistName}
          </p>

          {/* Artwork Title */}
          <h3 
            onClick={handleDetailsClick}
            className="font-serif text-[17px] font-medium text-neutral-900 dark:text-white cursor-pointer hover:text-amber-600 dark:hover:text-amber-500 transition-colors duration-300 line-clamp-1 mb-1.5"
            title={artwork.title}
          >
            {artwork.title}
          </h3>

          <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light line-clamp-1 italic mb-4">
            {artwork.medium}
          </p>
        </div>

        {/* Price and Action row */}
        <div className="border-t border-neutral-100 dark:border-neutral-800/60 pt-4 flex items-center justify-between mt-auto">
          <span className="font-mono text-[14px] font-semibold text-neutral-900 dark:text-white tracking-wide">
            ${artwork.price.toLocaleString()}
          </span>

          <button
            onClick={handleDetailsClick}
            className="text-[10px] font-bold tracking-widest uppercase text-neutral-800 dark:text-neutral-200 hover:text-amber-600 dark:hover:text-amber-500 transition-colors py-1 flex items-center space-x-1 group/btn cursor-pointer"
          >
            <span>Examine Details</span>
            <span className="transform translate-x-0 group-hover/btn:translate-x-1.5 transition-transform duration-300">→</span>
          </button>
        </div>
      </div>

    </motion.div>
  );
};
