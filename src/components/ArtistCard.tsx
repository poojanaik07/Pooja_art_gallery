import React from 'react';
import { Artist } from '../types';
import { useApp } from '../context/AppContext';
import { ARTWORKS } from '../data/artworks';
import { motion } from 'motion/react';
import { Award, Globe, Instagram, Twitter } from 'lucide-react';

interface ArtistCardProps {
  artist: Artist;
}

export const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => {
  const { navigate } = useApp();

  // Find actual artworks in our fixed catalog belonging to this artist
  const artistArtworks = ARTWORKS.filter((art) => art.artistId === artist.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ 
        y: -8, 
        scale: 1.01,
        boxShadow: "0 30px 60px -15px rgba(197, 160, 89, 0.12)"
      }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 18
      }}
      className="bg-white dark:bg-neutral-900 border border-neutral-150/80 dark:border-neutral-850 rounded-3xl overflow-hidden p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center hover:border-amber-500/30 dark:hover:border-amber-500/30 transition-all duration-500 relative group"
      id={`artist-card-${artist.id}`}
    >
      
      {/* Photo Column */}
      <div className="md:col-span-4 flex flex-col items-center">
        <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-neutral-100 dark:border-neutral-800 shadow-md group-hover:border-amber-500/40 transition-colors duration-500">
          <img
            src={artist.photo}
            alt={artist.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Social Links */}
        <div className="flex space-x-3 mt-4">
          {artist.social.instagram && (
            <a href="#" className="p-2 bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-500 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 rounded-full transition-colors" title="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
          )}
          {artist.social.twitter && (
            <a href="#" className="p-2 bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-500 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 rounded-full transition-colors" title="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
          )}
          {artist.social.website && (
            <a href="#" className="p-2 bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-500 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-400 rounded-full transition-colors" title="Website">
              <Globe className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Info Column */}
      <div className="md:col-span-8 flex flex-col justify-between h-full">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-amber-600 dark:text-amber-500 uppercase font-semibold">
            Resident Master Artist
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-neutral-900 dark:text-white mt-1 mb-2">
            {artist.name}
          </h2>
          <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 italic mb-4">
            Movement: {artist.style}
          </p>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed mb-6">
            {artist.bio}
          </p>

          {/* Awards */}
          <div className="mb-6 bg-neutral-50 dark:bg-neutral-800/30 rounded-2xl p-4 border border-neutral-100/50 dark:border-neutral-800/50">
            <h4 className="text-[10px] font-semibold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-3 flex items-center">
              <Award className="w-3.5 h-3.5 mr-1.5 text-amber-500" />
              Exhibition Credentials & Distinctions
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600 dark:text-neutral-300">
              {artist.awards.map((award, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-amber-600 dark:text-amber-500 mr-2">•</span>
                  <span className="font-light">{award}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Catalog Highlights */}
        <div>
          <h4 className="text-[10px] font-semibold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-3">
            In-Gallery Acquisitions ({artistArtworks.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {artistArtworks.map((art) => (
              <button
                key={art.id}
                onClick={() => navigate('artwork-details', art.id)}
                className="px-4 py-2 text-xs bg-white dark:bg-neutral-800 hover:bg-amber-50 dark:hover:bg-neutral-700/50 border border-neutral-200 dark:border-neutral-700 hover:border-amber-400 text-neutral-800 dark:text-neutral-200 hover:text-amber-700 dark:hover:text-amber-400 rounded-full cursor-pointer transition-all duration-300 font-light flex items-center space-x-1.5 shadow-xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-600 group-hover:bg-amber-500"></span>
                <span className="font-serif italic font-medium">{art.title}</span>
                <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
                  (${art.price.toLocaleString()})
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>

    </motion.div>
  );
};
