import React, { useState } from 'react';
import { 
  Heart, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  Phone,
  FileSpreadsheet,
  Eye,
  Check
} from 'lucide-react';
import { Property, Currency } from '../types';
import { formatPrice } from '../utils/formatters';

interface PropertyCardProps {
  property: Property;
  currency: Currency;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onOpenGallery: (property: Property, initialIndex?: number) => void;
  onOpenInquiry: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  currency,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
  onSelectProperty,
  onOpenGallery,
  onOpenInquiry
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const images = property.images;

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const isRent = property.status === 'for-rent';

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelectProperty(property)}
      className="group bg-white rounded-2xl border border-[#E2E0D8] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C8A27A]/60 transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Photo Carousel Container */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-[#E8E6DF]">
        <img
          src={images[currentImageIndex]?.url}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradient Scrim for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center space-x-1.5 pointer-events-auto">
            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider shadow-xs ${
              isRent 
                ? 'bg-[#2A4365] text-white' 
                : 'bg-[#1C1B1A] text-white border border-[#3A3835]'
            }`}>
              {isRent ? 'For Rent' : 'For Sale'}
            </span>

            {property.isExclusive && (
              <span className="px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#C8A27A] text-white shadow-xs flex items-center space-x-1">
                <Sparkles className="w-2.5 h-2.5" />
                <span>Exclusive</span>
              </span>
            )}
          </div>

          {/* Action Icons (Heart Favorite & Compare) */}
          <div className="flex items-center space-x-1.5 pointer-events-auto">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(property.id);
              }}
              title={isCompared ? "Remove from comparison" : "Add to comparison"}
              className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                isCompared
                  ? 'bg-[#8C6D46] text-white'
                  : 'bg-black/40 text-white/80 hover:bg-black/70 hover:text-white'
              }`}
            >
              {isCompared ? <Check className="w-3.5 h-3.5" /> : <FileSpreadsheet className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(property.id);
              }}
              title={isFavorite ? "Remove from saved" : "Save property"}
              className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                isFavorite
                  ? 'bg-[#8C6D46] text-white'
                  : 'bg-black/40 text-white/80 hover:bg-black/70 hover:text-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        {images.length > 1 && (
          <div className={`absolute inset-y-0 left-2 right-2 flex items-center justify-between pointer-events-none transition-opacity duration-200 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <button
              onClick={prevImage}
              className="pointer-events-auto p-1.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors shadow-md"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="pointer-events-auto p-1.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors shadow-md"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Bottom Carousel Dot Indicators & Gallery Quick Trigger */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center space-x-1 pointer-events-auto">
            {images.slice(0, 5).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  currentImageIndex === idx ? 'w-5 bg-[#C8A27A]' : 'w-1.5 bg-white/60'
                }`}
              />
            ))}
            {images.length > 5 && (
              <span className="text-[10px] text-white/80 ml-1 font-medium">+{images.length - 5}</span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenGallery(property, currentImageIndex);
            }}
            className="pointer-events-auto px-2 py-1 rounded bg-black/60 hover:bg-black/80 text-white text-[11px] font-medium backdrop-blur-xs flex items-center space-x-1 transition-colors"
          >
            <Eye className="w-3 h-3 text-[#C8A27A]" />
            <span>Gallery</span>
          </button>
        </div>
      </div>

      {/* Property Information Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Price & Location Header */}
          <div className="flex items-baseline justify-between gap-2 mb-1.5">
            <div className="text-xl font-bold text-[#171717] tracking-tight font-serif-heading">
              {formatPrice(property.financials.price, currency)}
              {isRent && (
                <span className="text-xs font-normal text-[#737067] ml-1 font-sans">
                  /{property.financials.rentPeriod || 'month'}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold text-[#8C6D46] uppercase tracking-wider bg-[#FBF7F0] px-2 py-0.5 rounded border border-[#C8A27A]/30">
              {property.specs.propertyType}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-base text-[#171717] line-clamp-1 group-hover:text-[#8C6D46] transition-colors mb-1">
            {property.title}
          </h3>

          {/* Address Line */}
          <div className="flex items-center text-xs text-[#737067] mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#8C6D46] mr-1 shrink-0" />
            <span className="truncate">
              {property.location.neighborhood}, {property.location.city}, {property.location.state || property.location.country}
            </span>
          </div>

          {/* Core Specifications Bar */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#F0EFEA] text-xs text-[#403E39]">
            <div className="flex items-center space-x-1.5">
              <Bed className="w-4 h-4 text-[#8C6D46]" />
              <span className="font-semibold">{property.specs.bedrooms}</span>
              <span className="text-[#8F8C82]">Beds</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Bath className="w-4 h-4 text-[#8C6D46]" />
              <span className="font-semibold">{property.specs.bathrooms}</span>
              <span className="text-[#8F8C82]">Baths</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Maximize2 className="w-4 h-4 text-[#8C6D46]" />
              <span className="font-semibold">{property.specs.sqft.toLocaleString()}</span>
              <span className="text-[#8F8C82]">sq ft</span>
            </div>
          </div>

          {/* Amenity tags pill summary */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {property.allAmenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="text-[11px] px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E8E6DF] text-[#555] font-medium"
              >
                {amenity}
              </span>
            ))}
            {property.allAmenities.length > 3 && (
              <span className="text-[11px] px-1.5 py-0.5 text-[#8F8C82] font-medium">
                +{property.allAmenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Agent mini footer */}
        <div className="mt-5 pt-3 border-t border-[#F0EFEA] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img
              src={property.agent.avatar}
              alt={property.agent.name}
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover border border-[#DDD9CE]"
            />
            <div className="text-[11px] leading-tight">
              <span className="font-semibold text-[#171717] block truncate max-w-[130px]">
                {property.agent.name}
              </span>
              <span className="text-[#8F8C82] text-[10px]">Private Advisor</span>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenInquiry(property);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#FAF9F6] hover:bg-[#1C1B1A] text-[#171717] hover:text-white border border-[#DDD9CE] hover:border-[#1C1B1A] text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center space-x-1"
          >
            <span>Inquire</span>
          </button>
        </div>
      </div>
    </div>
  );
};
