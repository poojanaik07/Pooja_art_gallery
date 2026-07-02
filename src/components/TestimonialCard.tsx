import React from 'react';
import { Quote, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  location: string;
  rating?: number;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  author,
  role,
  location,
  rating = 5
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ 
        y: -8, 
        scale: 1.015,
        boxShadow: "0 20px 40px -15px rgba(197, 160, 89, 0.12)"
      }}
      transition={{ 
        type: "spring",
        stiffness: 140,
        damping: 18
      }}
      className="p-8 md:p-10 bg-white dark:bg-neutral-900 border border-neutral-150/80 dark:border-neutral-800 rounded-2xl flex flex-col justify-between transition-all duration-500 shadow-sm hover:shadow-2xl hover:border-amber-500/30 dark:hover:border-amber-500/30 h-full relative group"
    >
      
      {/* Decorative background quote marker */}
      <Quote className="absolute top-6 right-8 w-12 h-12 text-neutral-50/70 dark:text-neutral-800/10 pointer-events-none group-hover:text-amber-500/5 transition-colors duration-500" />

      <div>
        {/* Stars */}
        <div className="flex items-center space-x-1 mb-6">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          ))}
        </div>

        {/* Content */}
        <p className="font-serif text-sm md:text-[15px] italic text-neutral-700 dark:text-neutral-300 leading-relaxed font-light mb-8">
          "{quote}"
        </p>
      </div>

      {/* Author details */}
      <div className="border-t border-neutral-50 dark:border-neutral-800/50 pt-5 flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
          {author}
        </span>
        <span className="text-[10px] font-medium tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mt-0.5 font-mono">
          {role} — {location}
        </span>
      </div>

    </motion.div>
  );
};
