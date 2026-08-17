import React, { useState, useEffect } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize, 
  Minimize, 
  Grid, 
  Sparkles, 
  Camera,
  Layers
} from 'lucide-react';
import { Property } from '../types';

interface PropertyGalleryModalProps {
  property: Property | null;
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export const PropertyGalleryModal: React.FC<PropertyGalleryModalProps> = ({
  property,
  initialIndex = 0,
  isOpen,
  onClose
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isGridMode, setIsGridMode] = useState(false);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  // Handle Keyboard Navigation (Left/Right/Escape)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % (property?.images.length || 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + (property?.images.length || 1)) % (property?.images.length || 1));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, property, onClose]);

  if (!isOpen || !property) return null;

  const images = property.images;
  const categories = ['All', ...Array.from(new Set(images.map((img) => img.category)))];

  const filteredImages = selectedCategory === 'All' 
    ? images 
    : images.filter((img) => img.category === selectedCategory);

  const currentImage = images[currentIndex] || images[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between text-white select-none animate-in fade-in duration-200">
      
      {/* Top Gallery Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-white/10 bg-black/40">
        <div>
          <div className="flex items-center space-x-2 text-xs text-[#C8A27A] font-semibold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            <span>High-Resolution Architectural Portfolio</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold font-serif-heading text-white line-clamp-1">
            {property.title}
          </h3>
        </div>

        {/* Gallery Mode Controls */}
        <div className="flex items-center space-x-3">
          {/* Category Filter Pills */}
          <div className="hidden md:flex items-center space-x-1 bg-white/10 p-1 rounded-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#171717] font-bold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsGridMode(!isGridMode)}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isGridMode
                ? 'bg-[#C8A27A] text-white border-[#C8A27A]'
                : 'border-white/20 hover:bg-white/10 text-white'
            }`}
            title="Toggle Grid Overview"
          >
            <Grid className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title="Close Gallery (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main View: Single Image OR Grid Mode */}
      <div className="flex-1 relative flex items-center justify-center p-4 sm:p-8 overflow-hidden">
        {isGridMode ? (
          <div className="w-full max-w-6xl h-full overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-2">
            {images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsGridMode(false);
                }}
                className="relative aspect-16/10 rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#C8A27A] group transition-all"
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3">
                  <span className="text-xs text-white font-medium">{img.caption}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Main Stage Image */}
            <div className="relative max-w-6xl max-h-[72vh] w-full h-full flex items-center justify-center">
              <img
                src={currentImage.url}
                alt={currentImage.caption}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl transition-all duration-300"
              />
            </div>

            {/* Left & Right Nav Arrows */}
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/10 backdrop-blur-md transition-all cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/10 backdrop-blur-md transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Thumbnail Strip & Caption */}
      {!isGridMode && (
        <div className="p-4 bg-black/60 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-white/80 max-w-md">
            <span className="font-semibold text-white mr-2">
              {currentIndex + 1} / {images.length}
            </span>
            <span>{currentImage.caption}</span>
            <span className="ml-2 text-[#C8A27A] font-mono text-[11px]">[{currentImage.category}]</span>
          </div>

          {/* Mini Thumbnail Carousel */}
          <div className="flex items-center space-x-2 overflow-x-auto max-w-xl py-1">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  currentIndex === idx ? 'border-[#C8A27A] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
