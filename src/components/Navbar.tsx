import React, { useState } from 'react';
import { 
  Building2, 
  Heart, 
  MapPin, 
  Phone, 
  Menu, 
  X, 
  SlidersHorizontal,
  Compass,
  FileSpreadsheet,
  Globe,
  Sparkles
} from 'lucide-react';
import { Currency } from '../types';
import { CURRENCY_RATES } from '../utils/formatters';

interface NavbarProps {
  activeTab: 'properties' | 'map' | 'services' | 'valuation';
  onSelectTab: (tab: 'properties' | 'map' | 'services' | 'valuation') => void;
  currency: Currency;
  onChangeCurrency: (curr: Currency) => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenScheduleViewing: () => void;
  onOpenValuation: () => void;
  onOpenContact: () => void;
  comparedCount: number;
  onOpenComparison: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  currency,
  onChangeCurrency,
  favoritesCount,
  onOpenFavorites,
  onOpenScheduleViewing,
  onOpenValuation,
  onOpenContact,
  comparedCount,
  onOpenComparison
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E8E6DF] transition-all duration-200">
      {/* Top micro-bar for Private Office & Contact */}
      <div className="hidden lg:flex items-center justify-between px-8 py-1.5 bg-[#1C1B1A] text-[#D1CFC7] text-xs font-medium tracking-wide">
        <div className="flex items-center space-x-6">
          <span className="flex items-center space-x-1.5 text-[#C8A27A]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Private Office & Global Acquisitions</span>
          </span>
          <span className="text-[#8C8980]">|</span>
          <span>Mayfair • Beverly Hills • Manhattan • Zurich • Dubai</span>
        </div>
        <div className="flex items-center space-x-6">
          <button 
            onClick={onOpenContact}
            className="hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
          >
            <Phone className="w-3 h-3 text-[#C8A27A]" />
            <span>Direct Client Desk: +1 (800) 840-AURA</span>
          </button>
          <span className="text-[#8C8980]">|</span>
          <button 
            onClick={onOpenValuation}
            className="text-[#C8A27A] hover:text-[#e0bb94] transition-colors font-semibold cursor-pointer"
          >
            Request Confidential Asset Valuation
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            onClick={() => onSelectTab('properties')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#1C1B1A] text-[#C8A27A] flex items-center justify-center border border-[#3A3835] group-hover:border-[#C8A27A] transition-colors shadow-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-[#171717] font-serif-heading block group-hover:text-[#8C6D46] transition-colors">
                AURA & STONE
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#737067] font-semibold block -mt-1">
                Estates & Asset Management
              </span>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#F0EFEA] p-1.5 rounded-full border border-[#E2E0D8]">
            <button
              onClick={() => onSelectTab('properties')}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                activeTab === 'properties'
                  ? 'bg-[#1C1B1A] text-white shadow-sm'
                  : 'text-[#57554F] hover:text-[#171717] hover:bg-white/60'
              }`}
            >
              Curated Estates
            </button>
            <button
              onClick={() => onSelectTab('map')}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center space-x-1.5 transition-all duration-200 cursor-pointer ${
                activeTab === 'map'
                  ? 'bg-[#1C1B1A] text-white shadow-sm'
                  : 'text-[#57554F] hover:text-[#171717] hover:bg-white/60'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Interactive Map</span>
            </button>
            <button
              onClick={() => onSelectTab('services')}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                activeTab === 'services'
                  ? 'bg-[#1C1B1A] text-white shadow-sm'
                  : 'text-[#57554F] hover:text-[#171717] hover:bg-white/60'
              }`}
            >
              Estate Management
            </button>
            <button
              onClick={() => onSelectTab('valuation')}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                activeTab === 'valuation'
                  ? 'bg-[#1C1B1A] text-white shadow-sm'
                  : 'text-[#57554F] hover:text-[#171717] hover:bg-white/60'
              }`}
            >
              Valuation
            </button>
          </nav>

          {/* Right Action Icons & Currency */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-[#DDD9CE] bg-white text-xs font-semibold text-[#403E39] hover:border-[#B3AEA0] transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#8C6D46]" />
                <span>{currency}</span>
              </button>
              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-36 bg-white rounded-xl shadow-xl border border-[#E2E0D8] py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  {(Object.keys(CURRENCY_RATES) as Currency[]).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => {
                        onChangeCurrency(curr);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-[#FAF9F6] transition-colors ${
                        currency === curr ? 'text-[#8C6D46] font-bold bg-[#F5F4EF]' : 'text-[#57554F]'
                      }`}
                    >
                      <span>{CURRENCY_RATES[curr].label}</span>
                      {currency === curr && <span className="w-1.5 h-1.5 rounded-full bg-[#8C6D46]"></span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Compare Drawer Trigger */}
            {comparedCount > 0 && (
              <button
                onClick={onOpenComparison}
                className="relative flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-[#C8A27A]/40 bg-[#FBF7F0] text-xs font-semibold text-[#8C6D46] hover:bg-[#F5EEDF] transition-colors cursor-pointer"
                title="Compare Selected Properties"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#8C6D46]" />
                <span>Compare ({comparedCount})</span>
              </button>
            )}

            {/* Favorites Icon */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2 rounded-lg border border-[#DDD9CE] bg-white hover:border-[#B3AEA0] text-[#57554F] hover:text-[#171717] transition-colors cursor-pointer"
              title="Saved Properties"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-[#8C6D46] text-[#8C6D46]' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#8C6D46] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Primary CTA Button */}
            <button
              onClick={onOpenScheduleViewing}
              className="px-4 py-2 rounded-lg bg-[#1C1B1A] text-white text-xs font-semibold tracking-wide hover:bg-[#33312E] transition-all duration-150 shadow-xs cursor-pointer"
            >
              Schedule Private Showing
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={onOpenFavorites}
              className="relative p-2 rounded-lg border border-[#DDD9CE] bg-white text-[#57554F]"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-[#8C6D46] text-[#8C6D46]' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#8C6D46] text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-[#DDD9CE] bg-white text-[#171717]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E8E6DF] bg-[#FAF9F6] px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onSelectTab('properties');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 text-center text-xs font-bold rounded-lg border ${
                activeTab === 'properties' ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-white text-[#333] border-[#DDD9CE]'
              }`}
            >
              Curated Estates
            </button>
            <button
              onClick={() => {
                onSelectTab('map');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 text-center text-xs font-bold rounded-lg border flex items-center justify-center space-x-1 ${
                activeTab === 'map' ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-white text-[#333] border-[#DDD9CE]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Interactive Map</span>
            </button>
            <button
              onClick={() => {
                onSelectTab('services');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 text-center text-xs font-bold rounded-lg border ${
                activeTab === 'services' ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-white text-[#333] border-[#DDD9CE]'
              }`}
            >
              Estate Services
            </button>
            <button
              onClick={() => {
                onSelectTab('valuation');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 text-center text-xs font-bold rounded-lg border ${
                activeTab === 'valuation' ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-white text-[#333] border-[#DDD9CE]'
              }`}
            >
              Valuation
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#E8E6DF]">
            <span className="text-xs font-medium text-[#737067]">Currency</span>
            <div className="flex space-x-1">
              {(['USD', 'EUR', 'GBP', 'AED'] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  onClick={() => onChangeCurrency(curr)}
                  className={`px-2 py-1 text-xs rounded font-semibold ${
                    currency === curr ? 'bg-[#1C1B1A] text-white' : 'bg-white border border-[#DDD9CE] text-[#555]'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                onOpenScheduleViewing();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 bg-[#1C1B1A] text-white rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm"
            >
              Schedule Private Showing
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
