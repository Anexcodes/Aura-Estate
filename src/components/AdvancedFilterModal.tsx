import React from 'react';
import { X, SlidersHorizontal, Check, Sparkles } from 'lucide-react';
import { FilterState, Currency } from '../types';
import { formatPrice } from '../utils/formatters';

interface AdvancedFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onUpdateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onResetFilters: () => void;
  currency: Currency;
  matchingCount: number;
}

const AVAILABLE_AMENITIES = [
  'Infinity Pool',
  'Private Yacht Dock',
  'Wine Cellar',
  'Private Cinema',
  'Tennis Court',
  'Spa & Sauna',
  'Ski-in / Ski-out',
  'Smart Home',
  'Panoramic Views',
  'Sea Views',
  'Private Beach',
  'Passenger Lift',
  'Staff Quarters / Mews',
  'Gym',
  'Garage / EV',
  'Fireplace'
];

export const AdvancedFilterModal: React.FC<AdvancedFilterModalProps> = ({
  isOpen,
  onClose,
  filters,
  onUpdateFilter,
  onResetFilters,
  currency,
  matchingCount
}) => {
  if (!isOpen) return null;

  const toggleAmenity = (amenity: string) => {
    if (filters.amenities.includes(amenity)) {
      onUpdateFilter('amenities', filters.amenities.filter((a) => a !== amenity));
    } else {
      onUpdateFilter('amenities', [...filters.amenities, amenity]);
    }
  };

  const isRent = filters.status === 'for-rent';
  const priceStep = isRent ? 5000 : 1000000;
  const maxPriceCap = isRent ? 100000 : 60000000;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#E2E0D8] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#E8E6DF] flex items-center justify-between bg-[#FAF9F6]">
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="w-5 h-5 text-[#8C6D46]" />
            <h3 className="text-lg font-bold text-[#171717] font-serif-heading">
              Advanced Estate Filter Matrix
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#737067] hover:text-[#171717] hover:bg-[#EAE8E0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Price Range Slider & Display */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#171717]">
                Maximum Price
              </label>
              <span className="text-sm font-bold text-[#8C6D46] bg-[#FBF7F0] px-3 py-1 rounded-lg border border-[#C8A27A]/30">
                {filters.maxPrice >= maxPriceCap 
                  ? 'No Maximum Limit' 
                  : `${formatPrice(filters.maxPrice, currency)}${isRent ? ' / month' : ''}`}
              </span>
            </div>
            <input
              type="range"
              min={isRent ? 10000 : 2000000}
              max={maxPriceCap}
              step={priceStep}
              value={filters.maxPrice}
              onChange={(e) => onUpdateFilter('maxPrice', Number(e.target.value))}
              className="w-full h-2 bg-[#E8E6DF] rounded-lg appearance-none cursor-pointer accent-[#1C1B1A]"
            />
            <div className="flex justify-between text-[11px] text-[#8F8C82] mt-1">
              <span>{formatPrice(isRent ? 10000 : 2000000, currency)}</span>
              <span>{formatPrice(maxPriceCap, currency)}+</span>
            </div>
          </div>

          {/* Bathrooms count */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
              Minimum Bathrooms
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[0, 4, 5, 6, 8].map((baths) => (
                <button
                  key={baths}
                  onClick={() => onUpdateFilter('minBathrooms', baths)}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    filters.minBathrooms === baths
                      ? 'bg-[#1C1B1A] text-white border-[#1C1B1A] shadow-xs'
                      : 'bg-[#FAF9F6] text-[#555] border-[#E2E0D8] hover:border-[#B3AEA0]'
                  }`}
                >
                  {baths === 0 ? 'Any' : `${baths}+ Baths`}
                </button>
              ))}
            </div>
          </div>

          {/* Living Area (Sq Ft) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#171717]">
                Minimum Interior Area
              </label>
              <span className="text-sm font-semibold text-[#171717]">
                {filters.minSqft > 0 ? `${filters.minSqft.toLocaleString()} sq ft+` : 'Any Size'}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[0, 6000, 8000, 12000].map((sqft) => (
                <button
                  key={sqft}
                  onClick={() => onUpdateFilter('minSqft', sqft)}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    filters.minSqft === sqft
                      ? 'bg-[#1C1B1A] text-white border-[#1C1B1A] shadow-xs'
                      : 'bg-[#FAF9F6] text-[#555] border-[#E2E0D8] hover:border-[#B3AEA0]'
                  }`}
                >
                  {sqft === 0 ? 'Any' : `${(sqft / 1000).toFixed(0)}k+ sq ft`}
                </button>
              ))}
            </div>
          </div>

          {/* Luxury Amenities Filter Pills */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2.5">
              Specific Luxury Features & Amenities
            </label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_AMENITIES.map((amenity) => {
                const isSelected = filters.amenities.includes(amenity);
                return (
                  <button
                    key={amenity}
                    onClick={() => toggleAmenity(amenity)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center space-x-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1B1A] text-white border-[#1C1B1A] shadow-xs'
                        : 'bg-[#FAF9F6] text-[#4F4D47] border-[#E2E0D8] hover:bg-white hover:border-[#C8A27A]'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#C8A27A]" />}
                    <span>{amenity}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#E8E6DF] bg-[#FAF9F6] flex items-center justify-between">
          <button
            onClick={onResetFilters}
            className="text-xs font-bold text-[#737067] hover:text-[#171717] underline underline-offset-4 cursor-pointer"
          >
            Reset Filters
          </button>
          
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#1C1B1A] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#33312E] transition-all shadow-sm cursor-pointer flex items-center space-x-2"
          >
            <span>View {matchingCount} Matching {matchingCount === 1 ? 'Estate' : 'Estates'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
