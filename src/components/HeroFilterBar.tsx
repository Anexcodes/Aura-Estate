import React, { useState } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Home, 
  DollarSign, 
  Bed, 
  RotateCcw,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { FilterState, PropertyType, Currency } from '../types';
import { formatPrice } from '../utils/formatters';

interface HeroFilterBarProps {
  filters: FilterState;
  onUpdateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onResetFilters: () => void;
  onOpenAdvancedFilters: () => void;
  totalResults: number;
  currency: Currency;
  activeFilterCount: number;
}

const PROPERTY_TYPES: (PropertyType | 'All Types')[] = [
  'All Types',
  'Villa',
  'Penthouse',
  'Modernist Estate',
  'Waterfront Mansion',
  'Townhouse',
  'Chalet'
];

const CITIES = [
  'All Locations',
  'Los Angeles',
  'New York',
  'London',
  'Miami Beach',
  'Aspen',
  'Cap Ferrat',
  'Zurich',
  'Dubai'
];

export const HeroFilterBar: React.FC<HeroFilterBarProps> = ({
  filters,
  onUpdateFilter,
  onResetFilters,
  onOpenAdvancedFilters,
  totalResults,
  currency,
  activeFilterCount
}) => {
  return (
    <div className="w-full bg-[#FAF9F6] border-b border-[#E8E6DF] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle Editorial Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#8C6D46] uppercase tracking-widest mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C8A27A]"></span>
              <span>Global Private Portfolio</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171717] font-serif-heading">
              Prime Residences & Trophy Estates
            </h1>
            <p className="text-[#66635B] text-sm mt-1 max-w-2xl">
              Curated architectural residences, waterfront sanctuaries, and alpine compounds across premier global destinations.
            </p>
          </div>

          {/* Quick Status Segment (All / For Sale / For Rent) */}
          <div className="flex items-center bg-[#F0EFEA] p-1 rounded-xl border border-[#E2E0D8] self-start md:self-auto">
            <button
              onClick={() => onUpdateFilter('status', 'all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filters.status === 'all'
                  ? 'bg-[#1C1B1A] text-white shadow-xs'
                  : 'text-[#57554F] hover:text-[#171717]'
              }`}
            >
              All Portfolios
            </button>
            <button
              onClick={() => onUpdateFilter('status', 'for-sale')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filters.status === 'for-sale'
                  ? 'bg-[#1C1B1A] text-white shadow-xs'
                  : 'text-[#57554F] hover:text-[#171717]'
              }`}
            >
              For Sale
            </button>
            <button
              onClick={() => onUpdateFilter('status', 'for-rent')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                filters.status === 'for-rent'
                  ? 'bg-[#1C1B1A] text-white shadow-xs'
                  : 'text-[#57554F] hover:text-[#171717]'
              }`}
            >
              For Rent
            </button>
          </div>
        </div>

        {/* Master Integrated Filter Panel */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-[#E2E0D8] shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            
            {/* Search Query Input */}
            <div className="lg:col-span-4 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9E9B91]">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search neighborhood, architect, or features (e.g. Bel Air, Pool)..."
                value={filters.searchQuery}
                onChange={(e) => onUpdateFilter('searchQuery', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs sm:text-sm text-[#171717] placeholder-[#8F8C82] focus:outline-none focus:border-[#C8A27A] focus:ring-1 focus:ring-[#C8A27A] transition-all"
              />
            </div>

            {/* City / Location Dropdown */}
            <div className="lg:col-span-2 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9E9B91]">
                <MapPin className="w-4 h-4" />
              </div>
              <select
                value={filters.city}
                onChange={(e) => onUpdateFilter('city', e.target.value)}
                className="w-full pl-9 pr-7 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs sm:text-sm text-[#171717] font-medium appearance-none cursor-pointer focus:outline-none focus:border-[#C8A27A]"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c === 'All Locations' ? 'all' : c}>
                    {c}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-[#9E9B91]">
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Property Type Dropdown */}
            <div className="lg:col-span-2 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9E9B91]">
                <Home className="w-4 h-4" />
              </div>
              <select
                value={filters.propertyType}
                onChange={(e) => onUpdateFilter('propertyType', e.target.value)}
                className="w-full pl-9 pr-7 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs sm:text-sm text-[#171717] font-medium appearance-none cursor-pointer focus:outline-none focus:border-[#C8A27A]"
              >
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type === 'All Types' ? 'all' : type}>
                    {type}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-[#9E9B91]">
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Bedrooms Count quick picker */}
            <div className="lg:col-span-2 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9E9B91]">
                <Bed className="w-4 h-4" />
              </div>
              <select
                value={filters.minBedrooms}
                onChange={(e) => onUpdateFilter('minBedrooms', Number(e.target.value))}
                className="w-full pl-9 pr-7 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs sm:text-sm text-[#171717] font-medium appearance-none cursor-pointer focus:outline-none focus:border-[#C8A27A]"
              >
                <option value={0}>Any Bedrooms</option>
                <option value={3}>3+ Bedrooms</option>
                <option value={4}>4+ Bedrooms</option>
                <option value={5}>5+ Bedrooms</option>
                <option value={6}>6+ Bedrooms</option>
                <option value={7}>7+ Bedrooms</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-[#9E9B91]">
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Advanced Filters Button & Reset */}
            <div className="lg:col-span-2 flex items-center space-x-2">
              <button
                onClick={onOpenAdvancedFilters}
                className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#1C1B1A] hover:bg-[#33312E] text-white rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer relative"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8A27A]" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-[#C8A27A] text-[#1C1B1A] text-[10px] font-bold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {activeFilterCount > 0 && (
                <button
                  onClick={onResetFilters}
                  className="p-2.5 rounded-xl border border-[#E2E0D8] bg-[#FAF9F6] hover:bg-white text-[#737067] hover:text-[#171717] transition-colors cursor-pointer"
                  title="Reset all filters"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

          {/* Quick Active Filter Pills */}
          <div className="mt-3 pt-3 border-t border-[#F0EFEA] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5 text-[#737067]">
              <span className="font-semibold text-[#171717]">
                Showing {totalResults} {totalResults === 1 ? 'Prime Estate' : 'Prime Estates'}
              </span>
              {filters.status !== 'all' && (
                <span className="px-2 py-0.5 rounded-md bg-[#F0EFEA] text-[#403E39] font-medium">
                  {filters.status === 'for-sale' ? 'For Sale' : 'For Rent'}
                </span>
              )}
              {filters.city !== 'all' && (
                <span className="px-2 py-0.5 rounded-md bg-[#F0EFEA] text-[#403E39] font-medium">
                  {filters.city}
                </span>
              )}
              {filters.propertyType !== 'all' && (
                <span className="px-2 py-0.5 rounded-md bg-[#F0EFEA] text-[#403E39] font-medium">
                  {filters.propertyType}
                </span>
              )}
              {filters.amenities.length > 0 && (
                <span className="px-2 py-0.5 rounded-md bg-[#FBF7F0] text-[#8C6D46] border border-[#C8A27A]/30 font-medium">
                  +{filters.amenities.length} amenities
                </span>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-[#8F8C82] text-xs">Sort:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => onUpdateFilter('sortBy', e.target.value as FilterState['sortBy'])}
                className="bg-transparent text-xs font-semibold text-[#171717] focus:outline-none cursor-pointer pr-2"
              >
                <option value="featured">Featured First</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="sqft-desc">Largest Area (Sq Ft)</option>
                <option value="newest">Newest Listed</option>
              </select>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
