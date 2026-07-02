import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ARTWORKS, ARTISTS, CATEGORIES } from '../data/artworks';
import { ArtworkCard } from '../components/ArtworkCard';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, RotateCcw, ArrowUpDown, Grid, List, Compass } from 'lucide-react';

export const Gallery: React.FC = () => {
  const { searchQuery, setSearchQuery } = useApp();

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArtist, setSelectedArtist] = useState('All');
  const [priceRange, setPriceRange] = useState<number>(25000); // Max budget
  const [sortBy, setSortBy] = useState('Latest');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Trigger loading effect when parameters change (mimic live backend server)
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedArtist, priceRange, sortBy, searchQuery]);

  // Handle resets
  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedArtist('All');
    setPriceRange(25000);
    setSortBy('Latest');
    setSearchQuery('');
  };

  // Filter & Sort Logic
  const filteredArtworks = useMemo(() => {
    let result = [...ARTWORKS];

    // 1. Text Search (title or artist name)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (art) =>
          art.title.toLowerCase().includes(query) ||
          art.artistName.toLowerCase().includes(query)
      );
    }

    // 2. Category Movement
    if (selectedCategory !== 'All') {
      result = result.filter((art) => art.category === selectedCategory);
    }

    // 3. Artist Filter
    if (selectedArtist !== 'All') {
      result = result.filter((art) => art.artistName === selectedArtist);
    }

    // 4. Price Limit
    result = result.filter((art) => art.price <= priceRange);

    // 5. Sorting
    if (sortBy === 'Price Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Popular') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // 'Latest'
      result.sort((a, b) => b.year - a.year);
    }

    return result;
  }, [searchQuery, selectedCategory, selectedArtist, priceRange, sortBy]);

  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-300 font-sans">
      
      {/* Page Header */}
      <div className="py-12 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-100 dark:border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl text-neutral-900 dark:text-white font-medium">
              The Curated Gallery
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 font-light mt-1 max-w-md">
              A private catalog of permanent physical paintings, calligraphy sheets, and luxury concrete structures.
            </p>
          </div>
          
          {/* Active Counters */}
          <div className="flex items-center justify-center sm:justify-start space-x-2 font-mono text-[11px] text-neutral-400 dark:text-neutral-500 bg-white dark:bg-neutral-900 px-4 py-2 rounded-full border border-neutral-200/50 dark:border-neutral-800 shadow-xs shrink-0 self-center">
            <Compass className="w-4 h-4 text-amber-500 mr-1.5" />
            <span>Showing {filteredArtworks.length} of {ARTWORKS.length} Masterpieces</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ================= DESKTOP FILTERS SIDEBAR ================= */}
        <aside className="hidden lg:block lg:col-span-3 space-y-8" id="desktop-filters-sidebar">
          
          {/* Filter Header with Reset */}
          <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] font-mono text-neutral-900 dark:text-white">
              Curation Filters
            </span>
            <button
              onClick={handleResetFilters}
              className="text-[10px] font-mono font-medium tracking-widest uppercase text-neutral-400 hover:text-amber-600 transition-colors flex items-center space-x-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Search Box */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono font-semibold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase">
              Filter By Keyword
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search artwork or artist..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700/60 rounded-full focus:outline-none focus:border-amber-600 transition-colors font-light placeholder-neutral-400"
              />
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          {/* Categories Buttons */}
          <div className="space-y-3">
            <label className="text-[10px] font-mono font-semibold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase block">
              Artistic Movement
            </label>
            <div className="flex flex-col space-y-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  id={`filter-btn-${cat}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left text-xs px-4 py-2.5 rounded-full cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-amber-50 dark:bg-neutral-850 border border-amber-500/30 text-amber-700 dark:text-amber-400 font-semibold shadow-xs'
                      : 'border border-transparent text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-850 hover:text-neutral-950 dark:hover:text-white font-light'
                  }`}
                >
                  {cat === 'All' ? 'All Movements' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Artists Select */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono font-semibold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase block">
              Master Artist
            </label>
            <select
              value={selectedArtist}
              onChange={(e) => setSelectedArtist(e.target.value)}
              className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 transition-colors font-light text-neutral-700 dark:text-neutral-300"
            >
              <option value="All">Pooja Naik (All Works)</option>
              {ARTISTS.map((artist) => (
                <option key={artist.id} value={artist.name}>
                  {artist.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] font-mono font-semibold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase">
              <span>Investment Limit</span>
              <span className="text-amber-600 font-mono font-bold text-xs">
                ${priceRange.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="5000"
              max="25000"
              step="1000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-amber-600 h-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
              <span>$5,000</span>
              <span>$25,000</span>
            </div>
          </div>

          {/* Sorting */}
          <div className="space-y-2">
            <label className="text-[10px] font-mono font-semibold tracking-widest text-neutral-400 dark:text-neutral-500 uppercase block">
              Sort Catalog
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 transition-colors font-light text-neutral-700 dark:text-neutral-300"
            >
              <option value="Latest">Acquisition Date (Latest)</option>
              <option value="Price Low to High">Price: Low to High</option>
              <option value="Price High to Low">Price: High to Low</option>
              <option value="Popular">Collector Rating (Popular)</option>
            </select>
          </div>

        </aside>

        {/* ================= ARTWORKS GRID & MOBILE CONTROL ================= */}
        <main className="col-span-1 lg:col-span-9 flex flex-col">
          
          {/* Mobile Filter Toggle Drawer trigger & Sort Row */}
          <div className="flex items-center justify-between lg:hidden mb-8 bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-100 dark:border-neutral-800">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="flex items-center space-x-2 text-xs font-semibold tracking-wider uppercase text-neutral-800 dark:text-neutral-200 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-amber-600" />
              <span>Filters & Sort</span>
            </button>
            
            <button
              onClick={handleResetFilters}
              className="text-[10px] font-mono tracking-wider uppercase text-neutral-400 hover:text-amber-500 cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* ================= MOBILE FILTER ACCORDION PANEL ================= */}
          <AnimatePresence>
            {showMobileFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden bg-neutral-50 dark:bg-neutral-850/30 p-6 rounded-3xl border border-neutral-200 dark:border-neutral-800 mb-8 space-y-6 overflow-hidden"
                id="mobile-filters-drawer"
              >
                {/* Search Box mobile */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-semibold text-neutral-400 uppercase">Search</label>
                  <input
                    type="text"
                    placeholder="Search artwork/artist..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-full text-neutral-900 dark:text-white"
                  />
                </div>

                {/* Categories Scroll mobile */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-semibold text-neutral-400 uppercase">Artistic Movement</label>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-xs px-3 py-1.5 rounded-full cursor-pointer transition-colors ${
                          selectedCategory === cat
                            ? 'bg-amber-600 text-white font-medium shadow-xs'
                            : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Artist filter mobile */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-semibold text-neutral-400 uppercase block">Resident Artist</label>
                  <select
                    value={selectedArtist}
                    onChange={(e) => setSelectedArtist(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full text-neutral-800 dark:text-neutral-200"
                  >
                    <option value="All">Pooja Naik (All Works)</option>
                    {ARTISTS.map((art) => (
                      <option key={art.id} value={art.name}>{art.name}</option>
                    ))}
                  </select>
                </div>

                {/* Price range mobile */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-mono font-semibold text-neutral-400">
                    <span>Investment Limit</span>
                    <span className="text-amber-500 font-bold">${priceRange.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="25000"
                    step="1000"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-amber-600"
                  />
                </div>

                {/* Sort mobile */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-semibold text-neutral-400 uppercase block">Sort Catalog</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full text-neutral-800 dark:text-neutral-200"
                  >
                    <option value="Latest">Acquisition Date (Latest)</option>
                    <option value="Price Low to High">Price: Low to High</option>
                    <option value="Price High to Low">Price: High to Low</option>
                    <option value="Popular">Collector Rating (Popular)</option>
                  </select>
                </div>

                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Apply Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ================= THE PRODUCTS DISPLAY / LOADING STATE ================= */}
          <div className="flex-grow">
            {isLoading ? (
              /* Skeletal Loading Blocks */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="animate-pulse bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl overflow-hidden p-4 space-y-4">
                    <div className="bg-neutral-100 dark:bg-neutral-800 aspect-[4/5] rounded-2xl w-full" />
                    <div className="h-4 bg-neutral-100 dark:bg-neutral-800 rounded-md w-1/3" />
                    <div className="h-6 bg-neutral-100 dark:bg-neutral-800 rounded-md w-3/4" />
                    <div className="h-4 bg-neutral-100 dark:bg-neutral-800 rounded-md w-1/2" />
                    <div className="h-10 bg-neutral-100 dark:bg-neutral-800 rounded-full w-full" />
                  </div>
                ))}
              </div>
            ) : filteredArtworks.length > 0 ? (
              /* Grid Layout of Artwork Cards */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="artworks-catalog-grid">
                {filteredArtworks.map((art) => (
                  <ArtworkCard key={art.id} artwork={art} />
                ))}
              </div>
            ) : (
              /* Empty Search Results Message */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-20 text-center flex flex-col items-center justify-center border border-neutral-150 dark:border-neutral-800 rounded-3xl"
                id="no-artworks-found"
              >
                <Compass className="w-12 h-12 text-neutral-300 dark:text-neutral-700 mb-4 animate-spin-slow" />
                <h3 className="font-serif text-lg text-neutral-900 dark:text-white font-medium mb-1">
                  No Acquisitions Match Filters
                </h3>
                <p className="text-xs text-neutral-400 font-light max-w-sm leading-relaxed mb-6">
                  We currently do not hold any fine art matching those strict specifications. Try expanding your parameters or searching another keyword.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs tracking-widest uppercase font-semibold rounded-full cursor-pointer hover:opacity-90 transition-opacity"
                >
                  Reset Parameters
                </button>
              </motion.div>
            )}
          </div>

        </main>
      </div>

    </div>
  );
};
