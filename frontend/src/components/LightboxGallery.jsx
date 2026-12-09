import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import SmartImage from './SmartImage.jsx';

/**
 * Reusable full-screen lightbox viewer with keyboard navigation,
 * previous/next controls, captions, and smooth Framer Motion transitions.
 */
export default function LightboxGallery({ items = [], activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0612]/92 backdrop-blur-xl p-4 md:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title || 'Image viewer'}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl rounded-2xl bg-[#190D24] border border-[#493451] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#493451] bg-[#25102F]/80">
              <div className="flex items-center gap-3 min-w-0">
                {currentItem.badge && (
                  <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-gradient-btn text-white">
                    {currentItem.badge}
                  </span>
                )}
                <h3 className="text-sm md:text-base font-semibold text-white truncate">
                  {currentItem.title || currentItem.event}
                </h3>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-mono text-[#C4B5FD]">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close image viewer"
                  className="p-2 rounded-lg bg-[#30143A] text-white hover:bg-[#DB2777] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Image viewport */}
            <div className="relative flex items-center justify-center bg-[#0A0612] max-h-[70vh] min-h-[300px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.image}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.22 }}
                  className="w-full flex items-center justify-center p-2 md:p-4"
                >
                  <SmartImage
                    src={currentItem.image}
                    alt={currentItem.caption || currentItem.title || 'Gallery image'}
                    loading="eager"
                    className="max-h-[64vh] w-auto max-w-full object-contain rounded-lg"
                    fallbackTitle={currentItem.title || currentItem.event}
                    fallbackSubtitle={currentItem.image}
                  />
                </motion.div>
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#25102F]/90 border border-[#493451] text-white hover:border-[#DB2777] hover:bg-[#DB2777] transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#25102F]/90 border border-[#493451] text-white hover:border-[#DB2777] hover:bg-[#DB2777] transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption & Thumbnail strip */}
            <div className="px-5 py-4 border-t border-[#493451] bg-[#190D24]">
              <p className="text-sm text-[#C4B5FD]">
                {currentItem.caption || currentItem.description}
              </p>

              {items.length > 1 && (
                <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                  {items.map((item, idx) => (
                    <button
                      key={item.id || item.image || idx}
                      type="button"
                      onClick={() => onChangeIndex(idx)}
                      aria-label={`View ${item.title || item.event || idx + 1}`}
                      className={`relative shrink-0 w-16 h-11 rounded-md overflow-hidden border transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'border-[#DB2777] ring-2 ring-[#DB2777]/40 scale-105'
                          : 'border-[#493451] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <SmartImage
                        src={item.image}
                        alt={item.title || item.event || 'Thumbnail'}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Small reusable trigger badge for expandable gallery cards.
 */
export function ExpandPosterHint({ label = 'Click to expand ↗' }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C4B5FD] group-hover:text-[#DB2777] transition-colors">
      <ZoomIn className="w-3.5 h-3.5" />
      {label}
    </span>
  );
}
