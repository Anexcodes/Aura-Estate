import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroFilterBar } from './components/HeroFilterBar';
import { AdvancedFilterModal } from './components/AdvancedFilterModal';
import { PropertyCard } from './components/PropertyCard';
import { PropertyMap } from './components/PropertyMap';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { PropertyGalleryModal } from './components/PropertyGalleryModal';
import { EstateServices } from './components/EstateServices';
import { ScheduleViewingModal } from './components/ScheduleViewingModal';
import { ContactModal } from './components/ContactModal';
import { PropertyComparisonModal } from './components/PropertyComparisonModal';
import { SavedPropertiesDrawer } from './components/SavedPropertiesDrawer';
import { Footer } from './components/Footer';

import { PROPERTIES } from './data/properties';
import { Property, FilterState, Currency } from './types';
import { 
  LayoutGrid, 
  Columns2, 
  Map as MapIcon, 
  Sparkles, 
  Filter, 
  RotateCcw,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';

const INITIAL_FILTERS: FilterState = {
  status: 'all',
  propertyType: 'all',
  city: 'all',
  minPrice: 0,
  maxPrice: 60000000,
  minBedrooms: 0,
  minBathrooms: 0,
  minSqft: 0,
  maxSqft: 50000,
  amenities: [],
  searchQuery: '',
  sortBy: 'featured'
};

export default function App() {
  // Navigation Tab State
  const [activeTab, setActiveTab] = useState<'properties' | 'map' | 'services' | 'valuation'>('properties');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'split' | 'map'>('grid');

  // Currency State (default USD, stored in localStorage)
  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('aurastone_currency');
    return (saved as Currency) || 'USD';
  });

  const handleCurrencyChange = (curr: Currency) => {
    setCurrency(curr);
    localStorage.setItem('aurastone_currency', curr);
  };

  // Filter State
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);

  // Favorites (Stored in localStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('aurastone_favorites');
      return saved ? JSON.parse(saved) : ['prop-1', 'prop-3'];
    } catch {
      return ['prop-1', 'prop-3'];
    }
  });

  useEffect(() => {
    localStorage.setItem('aurastone_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => 
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Comparison State
  const [comparedIds, setComparedIds] = useState<string[]>(['prop-1', 'prop-2']);

  const toggleCompare = (id: string) => {
    setComparedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        alert('You may compare up to 4 estates simultaneously.');
        return prev;
      }
      return [...prev, id];
    });
  };

  // Modals & Drawers
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [galleryState, setGalleryState] = useState<{ property: Property; initialIndex: number } | null>(null);
  const [scheduleModalState, setScheduleModalState] = useState<{ isOpen: boolean; property: Property | null }>({
    isOpen: false,
    property: null
  });
  const [contactModalState, setContactModalState] = useState<{ isOpen: boolean; property: Property | null }>({
    isOpen: false,
    property: null
  });
  const [isAdvancedFilterOpen, setIsAdvancedFilterOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  // Update Filter Helper
  const handleUpdateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  // Active filter count calculator
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.status !== 'all') count++;
    if (filters.propertyType !== 'all') count++;
    if (filters.city !== 'all') count++;
    if (filters.minBedrooms > 0) count++;
    if (filters.minBathrooms > 0) count++;
    if (filters.minSqft > 0) count++;
    if (filters.amenities.length > 0) count += filters.amenities.length;
    if (filters.searchQuery.trim() !== '') count++;
    return count;
  }, [filters]);

  // Filtered and Sorted Properties
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((prop) => {
      // Status filter
      if (filters.status !== 'all' && prop.status !== filters.status) {
        return false;
      }

      // City filter
      if (filters.city !== 'all' && prop.location.city.toLowerCase() !== filters.city.toLowerCase()) {
        return false;
      }

      // Property type filter
      if (filters.propertyType !== 'all' && prop.specs.propertyType !== filters.propertyType) {
        return false;
      }

      // Price filter
      if (filters.maxPrice < 60000000 && prop.financials.price > filters.maxPrice) {
        return false;
      }

      // Bedrooms filter
      if (filters.minBedrooms > 0 && prop.specs.bedrooms < filters.minBedrooms) {
        return false;
      }

      // Bathrooms filter
      if (filters.minBathrooms > 0 && prop.specs.bathrooms < filters.minBathrooms) {
        return false;
      }

      // Sqft filter
      if (filters.minSqft > 0 && prop.specs.sqft < filters.minSqft) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every((amenity) =>
          prop.allAmenities.some((a) => a.toLowerCase().includes(amenity.toLowerCase()))
        );
        if (!hasAllAmenities) return false;
      }

      // Search Query filter
      if (filters.searchQuery.trim() !== '') {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(q);
        const matchesCity = prop.location.city.toLowerCase().includes(q);
        const matchesNeighborhood = prop.location.neighborhood.toLowerCase().includes(q);
        const matchesAddress = prop.location.address.toLowerCase().includes(q);
        const matchesType = prop.specs.propertyType.toLowerCase().includes(q);
        const matchesTagline = prop.tagline.toLowerCase().includes(q);
        const matchesAmenities = prop.allAmenities.some((a) => a.toLowerCase().includes(q));

        if (!matchesTitle && !matchesCity && !matchesNeighborhood && !matchesAddress && !matchesType && !matchesTagline && !matchesAmenities) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-desc') return b.financials.price - a.financials.price;
      if (filters.sortBy === 'price-asc') return a.financials.price - b.financials.price;
      if (filters.sortBy === 'sqft-desc') return b.specs.sqft - a.specs.sqft;
      if (filters.sortBy === 'newest') return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [filters]);

  const savedPropertiesList = useMemo(() => {
    return PROPERTIES.filter((p) => favorites.includes(p.id));
  }, [favorites]);

  const comparedPropertiesList = useMemo(() => {
    return PROPERTIES.filter((p) => comparedIds.includes(p.id));
  }, [comparedIds]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171717] flex flex-col font-sans selection:bg-[#C8A27A] selection:text-white">
      
      {/* Global Navigation Header */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'valuation') {
            setTimeout(() => {
              const el = document.getElementById('valuation-calculator');
              el?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }
        }}
        currency={currency}
        onChangeCurrency={handleCurrencyChange}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsSavedDrawerOpen(true)}
        onOpenScheduleViewing={() => setScheduleModalState({ isOpen: true, property: null })}
        onOpenValuation={() => {
          setActiveTab('valuation');
          setTimeout(() => {
            const el = document.getElementById('valuation-calculator');
            el?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        onOpenContact={() => setContactModalState({ isOpen: true, property: null })}
        comparedCount={comparedIds.length}
        onOpenComparison={() => setIsComparisonOpen(true)}
      />

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1">
        
        {/* Properties or Map View */}
        {(activeTab === 'properties' || activeTab === 'map') && (
          <div>
            {/* Filter Bar & Search Hero */}
            <HeroFilterBar
              filters={filters}
              onUpdateFilter={handleUpdateFilter}
              onResetFilters={handleResetFilters}
              onOpenAdvancedFilters={() => setIsAdvancedFilterOpen(true)}
              totalResults={filteredProperties.length}
              currency={currency}
              activeFilterCount={activeFilterCount}
            />

            {/* View Layout Controls (Grid vs Split vs Full Map) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#171717] font-serif-heading">
                    {filters.status === 'for-sale' ? 'Estates For Sale' : filters.status === 'for-rent' ? 'Luxury Residences For Rent' : 'All Curated Global Estates'}
                  </h2>
                  <p className="text-xs text-[#737067]">
                    Displaying verified architectural acquisitions with direct private representation.
                  </p>
                </div>

                {/* Layout Mode Switcher */}
                <div className="flex items-center space-x-1 bg-[#F0EFEA] p-1 rounded-xl border border-[#E2E0D8] self-end sm:self-auto">
                  <button
                    onClick={() => {
                      setLayoutMode('grid');
                      setActiveTab('properties');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                      layoutMode === 'grid' && activeTab === 'properties'
                        ? 'bg-[#1C1B1A] text-white shadow-xs'
                        : 'text-[#57554F] hover:text-[#171717]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Grid</span>
                  </button>

                  <button
                    onClick={() => {
                      setLayoutMode('split');
                      setActiveTab('properties');
                    }}
                    className={`hidden lg:flex px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider items-center space-x-1.5 transition-all cursor-pointer ${
                      layoutMode === 'split' && activeTab === 'properties'
                        ? 'bg-[#1C1B1A] text-white shadow-xs'
                        : 'text-[#57554F] hover:text-[#171717]'
                    }`}
                  >
                    <Columns2 className="w-3.5 h-3.5" />
                    <span>Split (Map + List)</span>
                  </button>

                  <button
                    onClick={() => {
                      setLayoutMode('map');
                      setActiveTab('map');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                      layoutMode === 'map' || activeTab === 'map'
                        ? 'bg-[#1C1B1A] text-white shadow-xs'
                        : 'text-[#57554F] hover:text-[#171717]'
                    }`}
                  >
                    <MapIcon className="w-3.5 h-3.5" />
                    <span>Interactive Map</span>
                  </button>
                </div>
              </div>

              {/* View 1: Standard Multi-Column Grid */}
              {(layoutMode === 'grid' && activeTab === 'properties') && (
                <div>
                  {filteredProperties.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-[#E2E0D8] p-12 text-center my-8 space-y-4">
                      <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#E2E0D8] flex items-center justify-center mx-auto text-[#9E9B91]">
                        <SlidersHorizontal className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-[#171717] font-serif-heading">
                        No Estates Matched Your Filter Criteria
                      </h3>
                      <p className="text-xs text-[#737067] max-w-md mx-auto">
                        Try relaxing your price constraints, removing specific amenity filters, or selecting "All Locations".
                      </p>
                      <button
                        onClick={handleResetFilters}
                        className="px-5 py-2.5 bg-[#1C1B1A] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#33312E] transition-all cursor-pointer inline-flex items-center space-x-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset All Filters</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                      {filteredProperties.map((property) => (
                        <PropertyCard
                          key={property.id}
                          property={property}
                          currency={currency}
                          isFavorite={favorites.includes(property.id)}
                          onToggleFavorite={toggleFavorite}
                          isCompared={comparedIds.includes(property.id)}
                          onToggleCompare={toggleCompare}
                          onSelectProperty={(prop) => setSelectedProperty(prop)}
                          onOpenGallery={(prop, idx) => setGalleryState({ property: prop, initialIndex: idx || 0 })}
                          onOpenInquiry={(prop) => setContactModalState({ isOpen: true, property: prop })}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* View 2: Split View (List + Interactive Sticky Map) */}
              {(layoutMode === 'split' && activeTab === 'properties') && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Scrollable Property Cards */}
                  <div className="lg:col-span-6 space-y-6">
                    {filteredProperties.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        currency={currency}
                        isFavorite={favorites.includes(property.id)}
                        onToggleFavorite={toggleFavorite}
                        isCompared={comparedIds.includes(property.id)}
                        onToggleCompare={toggleCompare}
                        onSelectProperty={(prop) => setSelectedProperty(prop)}
                        onOpenGallery={(prop, idx) => setGalleryState({ property: prop, initialIndex: idx || 0 })}
                        onOpenInquiry={(prop) => setContactModalState({ isOpen: true, property: prop })}
                      />
                    ))}
                  </div>

                  {/* Right Column: Sticky Interactive Leaflet Map */}
                  <div className="lg:col-span-6 sticky top-28">
                    <PropertyMap
                      properties={filteredProperties}
                      selectedProperty={selectedProperty}
                      onSelectProperty={(prop) => setSelectedProperty(prop)}
                      currency={currency}
                      isFullView={true}
                    />
                  </div>
                </div>
              )}

              {/* View 3: Fullscreen Map View */}
              {(layoutMode === 'map' || activeTab === 'map') && (
                <div className="space-y-6">
                  <PropertyMap
                    properties={filteredProperties}
                    selectedProperty={selectedProperty}
                    onSelectProperty={(prop) => setSelectedProperty(prop)}
                    currency={currency}
                    isFullView={true}
                  />

                  {/* Quick Card Horizontal Carousel below map */}
                  <div className="pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8C6D46]">
                        Mapped Estates ({filteredProperties.length})
                      </span>
                      <span className="text-xs text-[#737067]">
                        Click pins to highlight estate locations
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {filteredProperties.slice(0, 4).map((prop) => (
                        <div
                          key={prop.id}
                          onClick={() => setSelectedProperty(prop)}
                          className="p-3 bg-white rounded-2xl border border-[#E2E0D8] hover:border-[#C8A27A] cursor-pointer transition-all flex items-center space-x-3"
                        >
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#E8E6DF] shrink-0">
                            <img
                              src={prop.images[0]?.url}
                              alt={prop.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-xs text-[#171717] truncate">{prop.title}</h4>
                            <div className="text-[11px] text-[#737067]">{prop.location.city}</div>
                            <div className="font-bold text-xs text-[#8C6D46] mt-0.5">
                              {prop.financials.price >= 1000000 
                                ? `$${(prop.financials.price / 1000000).toFixed(1)}M` 
                                : `$${(prop.financials.price / 1000).toFixed(0)}k/mo`}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Estate Services & Valuation Tab */}
        {(activeTab === 'services' || activeTab === 'valuation') && (
          <EstateServices
            currency={currency}
            onOpenContact={() => setContactModalState({ isOpen: true, property: null })}
          />
        )}

      </main>

      {/* Footer */}
      <Footer
        onOpenValuation={() => {
          setActiveTab('valuation');
          setTimeout(() => {
            const el = document.getElementById('valuation-calculator');
            el?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        onOpenContact={() => setContactModalState({ isOpen: true, property: null })}
      />

      {/* Modals & Overlays */}
      
      {/* 1. Property Detail Full View Modal */}
      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        currency={currency}
        isFavorite={selectedProperty ? favorites.includes(selectedProperty.id) : false}
        onToggleFavorite={toggleFavorite}
        onOpenGallery={(prop, idx) => setGalleryState({ property: prop, initialIndex: idx || 0 })}
        onOpenScheduleViewing={(prop) => setScheduleModalState({ isOpen: true, property: prop })}
        onOpenInquiry={(prop) => setContactModalState({ isOpen: true, property: prop })}
      />

      {/* 2. Fullscreen High-Resolution Gallery Modal */}
      <PropertyGalleryModal
        property={galleryState?.property || null}
        initialIndex={galleryState?.initialIndex || 0}
        isOpen={!!galleryState}
        onClose={() => setGalleryState(null)}
      />

      {/* 3. Advanced Multi-Criteria Filter Modal */}
      <AdvancedFilterModal
        isOpen={isAdvancedFilterOpen}
        onClose={() => setIsAdvancedFilterOpen(false)}
        filters={filters}
        onUpdateFilter={handleUpdateFilter}
        onResetFilters={handleResetFilters}
        currency={currency}
        matchingCount={filteredProperties.length}
      />

      {/* 4. Schedule VIP Private Viewing Modal */}
      <ScheduleViewingModal
        isOpen={scheduleModalState.isOpen}
        onClose={() => setScheduleModalState({ isOpen: false, property: null })}
        property={scheduleModalState.property}
        currency={currency}
      />

      {/* 5. Contact & Brochure Request Modal */}
      <ContactModal
        isOpen={contactModalState.isOpen}
        onClose={() => setContactModalState({ isOpen: false, property: null })}
        property={contactModalState.property}
        currency={currency}
      />

      {/* 6. Side-by-Side Property Comparison Matrix Modal */}
      <PropertyComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        comparedProperties={comparedPropertiesList}
        onRemoveFromComparison={toggleCompare}
        onClearComparison={() => setComparedIds([])}
        onSelectProperty={(prop) => setSelectedProperty(prop)}
        currency={currency}
      />

      {/* 7. Saved Favorites Slide-Over Drawer */}
      <SavedPropertiesDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedProperties={savedPropertiesList}
        onRemoveFavorite={toggleFavorite}
        onClearFavorites={() => setFavorites([])}
        onSelectProperty={(prop) => setSelectedProperty(prop)}
        onOpenScheduleViewing={(prop) => setScheduleModalState({ isOpen: true, property: prop })}
        currency={currency}
      />

    </div>
  );
}
