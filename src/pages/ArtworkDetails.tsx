import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ARTWORKS } from '../data/artworks';
import { ArtworkCard } from '../components/ArtworkCard';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Share2, 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  Star, 
  MessageSquare, 
  Maximize2, 
  Check, 
  X,
  CreditCard
} from 'lucide-react';

export const ArtworkDetails: React.FC = () => {
  const { selectedArtworkId, navigate, addToCart, user, setShowAuthWarning } = useApp();

  // Find active artwork
  const artwork = useMemo(() => {
    return ARTWORKS.find((art) => art.id === selectedArtworkId) || ARTWORKS[0];
  }, [selectedArtworkId]);

  // Gallery Active Image
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const DEFAULT_ARTWORK_IMAGE = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80';
  const [activeImgSrc, setActiveImgSrc] = useState(() => {
    const art = ARTWORKS.find((a) => a.id === selectedArtworkId) || ARTWORKS[0];
    return art.image || DEFAULT_ARTWORK_IMAGE;
  });

  // Zoom lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Hover zoom effect coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Copy share state
  const [copiedShare, setCopiedShare] = useState(false);

  // Local reviews list (allows simulated adding)
  const [localReviews, setLocalReviews] = useState(() => artwork.reviews);
  const [newAuthor, setNewAuthor] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Curation Detail Images State
  const [localAdditionalImages, setLocalAdditionalImages] = useState<string[]>([]);
  const [newCurationUrl, setNewCurationUrl] = useState('');
  const [curationError, setCurationError] = useState('');
  const [curationSuccess, setCurationSuccess] = useState(false);

  // Refresh reviews state when artwork changes
  React.useEffect(() => {
    setLocalReviews(artwork.reviews);
    setLocalAdditionalImages(artwork.additionalImages || []);
    setActiveImgIdx(0);
    setReviewSuccess(false);
    setNewCurationUrl('');
    setCurationError('');
    setCurationSuccess(false);
  }, [artwork]);

  React.useEffect(() => {
    const primarySrc = (localAdditionalImages && localAdditionalImages[activeImgIdx]) || artwork.image || DEFAULT_ARTWORK_IMAGE;
    setActiveImgSrc(primarySrc);
  }, [artwork, localAdditionalImages, activeImgIdx]);

  const handleCurationImageAdd = (urlToRegister?: string) => {
    const url = urlToRegister || newCurationUrl;
    if (!url || !url.trim()) {
      setCurationError('Please provide a valid image URL.');
      return;
    }
    
    // Simple basic URL validation
    if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('/')) {
      setCurationError('Please enter a valid HTTP/HTTPS or local image path.');
      return;
    }

    // Add to the local list
    const updatedImages = [...localAdditionalImages, url.trim()];
    setLocalAdditionalImages(updatedImages);
    setNewCurationUrl('');
    setCurationError('');
    setCurationSuccess(true);
    
    // Automatically select the newly added image
    setActiveImgIdx(updatedImages.length - 1);
    
    setTimeout(() => {
      setCurationSuccess(false);
    }, 3000);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  const handleShareClick = () => {
    setCopiedShare(true);
    // Copy a fake premium URL
    navigator.clipboard.writeText(`${window.location.origin}/acquisitions/masterpiece-${artwork.id}`);
    setTimeout(() => {
      setCopiedShare(false);
    }, 2000);
  };

  const handleAddToCartClick = () => {
    const success = addToCart(artwork);
    if (success && user) {
      // Navigate to cart or show success status
      // In our design, we'll navigate directly to the cart page for smooth flow
      navigate('cart');
    }
  };

  const handleBuyNowClick = () => {
    if (!user) {
      setShowAuthWarning(true);
      return;
    }
    const success = addToCart(artwork);
    if (success) {
      navigate('checkout');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const newRev = {
      id: `rev-user-${Date.now()}`,
      author: newAuthor,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0]
    };

    setLocalReviews((prev) => [newRev, ...prev]);
    setNewAuthor('');
    setNewComment('');
    setNewRating(5);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  // Find 3 recommended masterpieces (same category, excluding current)
  const similarArtworks = useMemo(() => {
    return ARTWORKS.filter((art) => art.category === artwork.category && art.id !== artwork.id).slice(0, 3);
  }, [artwork]);

  return (
    <div className="bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 min-h-screen transition-colors duration-300 pb-20 font-sans">
      
      {/* Navigation and Actions Header Bar */}
      <div className="border-b border-neutral-100 dark:border-neutral-800 py-4 bg-neutral-50/50 dark:bg-neutral-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={() => navigate('gallery')}
            className="flex items-center space-x-1 text-xs font-semibold tracking-wider uppercase text-neutral-600 dark:text-neutral-300 hover:text-amber-600 dark:hover:text-amber-500 cursor-pointer"
            id="back-to-gallery-btn"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Exhibition Catalogue</span>
          </button>

          {/* Share Action */}
          <button
            onClick={handleShareClick}
            className="flex items-center space-x-1.5 px-4 py-2 border border-neutral-200 dark:border-neutral-800 hover:border-amber-500 bg-white dark:bg-neutral-950 rounded-full text-xs font-medium tracking-widest uppercase transition-all text-neutral-600 dark:text-neutral-300 cursor-pointer hover:text-amber-600 dark:hover:text-amber-500 shadow-xs"
            title="Copy acquisition link"
            id="share-artwork-btn"
          >
            {copiedShare ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-600 font-bold">Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share URL</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12" id="artwork-details-container">
        
        {/* ================= LEFT COLUMN: IMAGES & ZOOM ================= */}
        <section className="lg:col-span-7 space-y-6">
          
          {/* Active Image Stage with Magnifying zoom */}
          <div 
            className="relative aspect-[4/5] bg-neutral-50 dark:bg-neutral-950 rounded-3xl overflow-hidden border border-neutral-150 dark:border-neutral-800/60 shadow-md cursor-crosshair group"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            id="artwork-zoom-stage"
          >
             <img
              src={activeImgSrc}
              alt={artwork.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-100 ease-out"
              onError={() => setActiveImgSrc(DEFAULT_ARTWORK_IMAGE)}
              style={
                isHovered
                  ? {
                      transform: 'scale(1.8)',
                      transformOrigin: `${mousePos.x}% ${mousePos.y}%`
                    }
                  : { transform: 'scale(1)' }
              }
            />

            {/* Instruction badge */}
            <div className="absolute bottom-4 right-4 z-10 px-3 py-1.5 bg-neutral-950/50 backdrop-blur-md rounded-full text-[9px] font-mono tracking-widest text-white/90 pointer-events-none uppercase">
              Hover image to magnify details
            </div>

            {/* Lightbox Trigger button */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md text-neutral-800 dark:text-white rounded-full border border-neutral-200 dark:border-neutral-800 shadow-sm hover:scale-110 hover:bg-white transition-all cursor-pointer"
              title="Inspect canvas fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Thumbnail strip selection */}
          <div className="flex flex-wrap gap-3" id="artwork-thumbnail-strip">
            {localAdditionalImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIdx(idx)}
                className={`relative w-20 h-16 sm:w-24 sm:h-20 rounded-xl overflow-hidden border cursor-pointer transition-all ${
                  activeImgIdx === idx
                    ? 'border-amber-500 ring-2 ring-amber-500/20'
                    : 'border-neutral-100 dark:border-neutral-800 hover:border-neutral-400'
                }`}
              >
                <img
                  src={img || DEFAULT_ARTWORK_IMAGE}
                  alt={`Detail View ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.src = DEFAULT_ARTWORK_IMAGE; }}
                />
              </button>
            ))}
          </div>

          {/* Curation Add Image Widget */}
          <div className="mt-8 p-6 bg-neutral-50 dark:bg-neutral-900/40 rounded-3xl border border-neutral-150/40 dark:border-neutral-800/40 space-y-4" id="curation-image-add-section">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              <h3 className="font-serif text-sm font-medium text-neutral-900 dark:text-white uppercase tracking-wider">
                Curator's Studio
              </h3>
            </div>
            
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
              Enhance this masterpiece's cataloguing. Register a high-resolution detail image (brushstroke closeup, canvas weave, or framing detail) to expand its aesthetic pedigree.
            </p>

            {/* Presets Grid */}
            <div className="space-y-2">
              <p className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-semibold">
                Quick Curation Presets:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    name: 'Brush Zoom',
                    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
                    label: 'Impasto Layer'
                  },
                  {
                    name: 'Gilded Frame',
                    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
                    label: 'Frame Moulding'
                  },
                  {
                    name: 'Canvas Texture',
                    url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
                    label: 'Linen Weave'
                  }
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleCurationImageAdd(preset.url)}
                    className="group relative flex flex-col items-center p-2 bg-white dark:bg-neutral-850 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl border border-neutral-200/60 dark:border-neutral-800/60 transition-all text-left cursor-pointer"
                  >
                    <div className="w-full aspect-square rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-900 mb-1.5">
                      <img
                        src={preset.url}
                        alt={preset.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform group-hover:scale-110"
                      />
                    </div>
                    <span className="text-[10px] font-mono font-medium text-neutral-700 dark:text-neutral-300 truncate w-full text-center">
                      {preset.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom URL Input */}
            <div className="space-y-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
              <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-450 dark:text-neutral-500 block font-semibold">
                Or Register Custom Detail Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/... or local path"
                  value={newCurationUrl}
                  onChange={(e) => setNewCurationUrl(e.target.value)}
                  className="flex-1 px-4 py-2 text-xs bg-white dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-800 rounded-xl focus:outline-hidden focus:border-amber-500 font-mono text-neutral-700 dark:text-neutral-300 placeholder:text-neutral-450"
                />
                <button
                  type="button"
                  onClick={() => handleCurationImageAdd()}
                  className="px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold tracking-wider uppercase rounded-xl hover:bg-neutral-800 dark:hover:bg-neutral-50 transition-colors flex items-center space-x-1 shrink-0 cursor-pointer"
                >
                  <span>Add</span>
                </button>
              </div>
              
              {curationError && (
                <p className="text-[10px] text-red-500 font-mono flex items-center">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5" />
                  {curationError}
                </p>
              )}

              {curationSuccess && (
                <p className="text-[10px] text-emerald-500 font-mono flex items-center">
                  <Check className="w-3.5 h-3.5 text-emerald-500 mr-1.5" />
                  Detail view registered successfully to the active pedigree!
                </p>
              )}
            </div>
          </div>

        </section>

        {/* ================= RIGHT COLUMN: ACQUISITION SPECS ================= */}
        <section className="lg:col-span-5 flex flex-col justify-between" id="artwork-specs-column">
          <div className="space-y-6">
            
            {/* Header movement & rating */}
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-amber-50 dark:bg-neutral-800/40 text-[10px] tracking-widest font-mono text-amber-700 dark:text-amber-400 uppercase rounded-full border border-amber-500/10 font-bold">
                {artwork.category} movement
              </span>

              {/* Rating */}
              <div className="flex items-center space-x-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span className="font-bold">{artwork.rating}</span>
                <span>({localReviews.length} collector reviews)</span>
              </div>
            </div>

            {/* Title & Artist */}
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-wide text-neutral-900 dark:text-white mb-2">
                {artwork.title}
              </h1>
              <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-1">
                EXHIBITED BY
              </p>
              <p className="font-serif text-lg font-medium text-amber-600 dark:text-amber-500 hover:underline cursor-pointer" onClick={() => navigate('artists')}>
                {artwork.artistName}
              </p>
            </div>

            {/* Primary Details Table */}
            <div className="grid grid-cols-2 gap-4 border-y border-neutral-100 dark:border-neutral-800 py-6 font-mono text-xs">
              <div>
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-0.5">Medium</p>
                <p className="text-neutral-700 dark:text-neutral-300 font-sans font-light">{artwork.medium}</p>
              </div>
              <div>
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-0.5">Physical Size</p>
                <p className="text-neutral-700 dark:text-neutral-300 font-sans font-light">{artwork.size}</p>
              </div>
              <div className="mt-2">
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-0.5">Year of Curation</p>
                <p className="text-neutral-700 dark:text-neutral-300 font-sans font-light">{artwork.year}</p>
              </div>
              <div className="mt-2">
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-0.5">Original Certifications</p>
                <p className="text-neutral-700 dark:text-neutral-300 font-sans font-light flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-500 mr-1 shrink-0" />
                  Museum Grade Seal
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <p className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-semibold">
                Curator's Notes
              </p>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light leading-relaxed">
                {artwork.description}
              </p>
            </div>

            {/* Price Module */}
            <div className="p-6 bg-neutral-50 dark:bg-neutral-850/30 rounded-3xl border border-neutral-150/40 dark:border-neutral-800/40 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 uppercase">Valuation</span>
                <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                  ${artwork.price.toLocaleString()}
                </span>
              </div>

              {/* Status and Logistics */}
              <div className="space-y-2.5 pt-2 border-t border-neutral-100 dark:border-neutral-800 font-sans text-xs font-light text-neutral-500 dark:text-neutral-400">
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>White-glove courier, fully insured crated delivery included.</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Includes Certificate of Authenticity & curatorial pedigree book.</span>
                </div>
              </div>

              {/* Acquisition Buttons */}
              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {artwork.availability ? (
                  <>
                    <button
                      onClick={handleAddToCartClick}
                      className="px-6 py-3.5 border border-neutral-900 dark:border-white hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-900 dark:text-white text-xs font-semibold tracking-widest uppercase rounded-full transition-all flex items-center justify-center space-x-2 cursor-pointer"
                      id="details-add-to-cart-btn"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Collection</span>
                    </button>
                    
                    <button
                      onClick={handleBuyNowClick}
                      className="px-6 py-3.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold tracking-widest uppercase rounded-full shadow-lg transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                      id="details-buy-now-btn"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Acquire Now</span>
                    </button>
                  </>
                ) : (
                  <div className="col-span-2 text-center py-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-500 text-xs uppercase font-mono tracking-widest rounded-full border border-neutral-200 dark:border-neutral-700">
                    Acquisition Completed by Private Collector
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* ================= REVIEWS SEGMENT ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-100 dark:border-neutral-800">
        <h2 className="font-serif text-2xl text-neutral-900 dark:text-white mb-8 flex items-center">
          <MessageSquare className="w-5 h-5 text-amber-500 mr-2.5" />
          Collector Reviews & Testimony
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Reviews list */}
          <div className="lg:col-span-7 space-y-6">
            {localReviews.length > 0 ? (
              localReviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-neutral-50 dark:bg-neutral-850/20 border border-neutral-150/40 dark:border-neutral-800/40 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">{rev.author}</p>
                      <p className="text-[10px] text-neutral-400 font-mono">{rev.date}</p>
                    </div>

                    {/* Stars */}
                    <div className="flex space-x-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-500 text-amber-500' : 'text-neutral-200 dark:text-neutral-700'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-light leading-relaxed text-neutral-600 dark:text-neutral-300">
                    "{rev.comment}"
                  </p>
                </div>
              ))
            ) : (
              <p className="text-xs text-neutral-400 font-mono py-6">No evaluations have been submitted yet. Be the first to catalog your appraisal.</p>
            )}
          </div>

          {/* Leave a review form */}
          <div className="lg:col-span-5 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 p-6 sm:p-8 rounded-3xl h-fit">
            <h4 className="font-serif text-lg text-neutral-900 dark:text-white mb-1.5 font-medium">
              Collector Appraisal
            </h4>
            <p className="text-xs text-neutral-400 font-light mb-6">
              Share your aesthetic analysis or evaluation of this physical canvas.
            </p>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1 block">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Arthur Sterling"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-full focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1 block">Rating Appraisal</label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="p-1 cursor-pointer transition-transform hover:scale-125"
                    >
                      <Star className={`w-5 h-5 ${star <= newRating ? 'fill-amber-500 text-amber-500' : 'text-neutral-200 dark:text-neutral-700'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1 block">Appraisal Statement</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Analyze composition, textured paint brushstrokes, lighting depth..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-neutral-50 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-700 rounded-2xl focus:outline-none focus:border-amber-600 text-neutral-900 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-neutral-950 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-bold tracking-widest uppercase rounded-full cursor-pointer transition-colors shadow-xs"
              >
                Submit Appraisal
              </button>

              <AnimatePresence>
                {reviewSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl text-center font-mono border border-emerald-200/50"
                  >
                    Appraisal saved to local catalog!
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </section>

      {/* ================= RECOMMENDED PRODUCTS SEGMENT ================= */}
      {similarArtworks.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-serif text-2xl text-neutral-900 dark:text-white font-medium">
              Complementary Masterpieces
            </h2>
            <button
              onClick={() => navigate('gallery')}
              className="text-xs font-semibold tracking-widest uppercase text-amber-600 hover:text-neutral-900 transition-colors"
            >
              Browse Category Route →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similarArtworks.map((art) => (
              <ArtworkCard key={art.id} artwork={art} />
            ))}
          </div>
        </section>
      )}

      {/* ================= FULLSCREEN ZOOM LIGHTBOX MODAL ================= */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="absolute inset-0 bg-neutral-950 bg-opacity-95"
            />

            {/* Lightbox Image Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-5xl w-full aspect-[4/5] max-h-[85vh] bg-transparent rounded-2xl overflow-hidden z-10 flex items-center justify-center"
            >
              <img
                src={activeImgSrc}
                alt={artwork.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain rounded-lg"
                onError={() => setActiveImgSrc(DEFAULT_ARTWORK_IMAGE)}
              />

              {/* Close Button */}
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 p-3 bg-black/60 hover:bg-black text-white rounded-full transition-colors cursor-pointer"
                title="Close fullscreen view"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
