import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  Share2, 
  Printer, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize2, 
  Calendar, 
  ShieldCheck, 
  Zap, 
  Compass, 
  Phone, 
  Mail, 
  MessageSquare, 
  ChevronRight, 
  Sparkles, 
  Car, 
  Calculator, 
  Layers, 
  Eye, 
  Check, 
  Download,
  Info
} from 'lucide-react';
import { Property, Currency } from '../types';
import { formatPrice, calculateMortgage, formatNumber } from '../utils/formatters';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
  currency: Currency;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenGallery: (property: Property, index?: number) => void;
  onOpenScheduleViewing: (property: Property) => void;
  onOpenInquiry: (property: Property) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  currency,
  isFavorite,
  onToggleFavorite,
  onOpenGallery,
  onOpenScheduleViewing,
  onOpenInquiry
}) => {
  if (!property) return null;

  // Mortgage Calculator local state
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.25);
  const [loanTerm, setLoanTerm] = useState(30);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const isRent = property.status === 'for-rent';

  const mortgageCalc = calculateMortgage(
    property.financials.price,
    downPaymentPercent,
    interestRate,
    loanTerm,
    property.financials.annualPropertyTax,
    property.financials.estimatedInsuranceAnnual,
    property.financials.hoaMonthlyFee
  );

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setToastMessage('Exclusive property link copied to clipboard.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6">
      {/* Toast alert */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-60 bg-[#1C1B1A] text-white px-4 py-2.5 rounded-xl shadow-xl text-xs font-semibold flex items-center space-x-2 border border-[#C8A27A] animate-in fade-in slide-in-from-top-2">
          <Check className="w-4 h-4 text-[#C8A27A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-[#FAF9F6] w-full max-w-6xl rounded-3xl shadow-2xl border border-[#E2E0D8] overflow-hidden my-auto max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Control Bar */}
        <div className="px-6 py-4 border-b border-[#E8E6DF] bg-white flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-mono font-bold text-[#8C6D46] bg-[#FBF7F0] px-2.5 py-1 rounded-md border border-[#C8A27A]/30">
              REF: {property.referenceCode}
            </span>
            <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
              isRent ? 'bg-[#2A4365] text-white' : 'bg-[#1C1B1A] text-white'
            }`}>
              {isRent ? 'For Rent' : 'For Sale'}
            </span>
            {property.isExclusive && (
              <span className="hidden sm:inline-flex items-center space-x-1 text-xs font-bold text-[#8C6D46] bg-[#FBF7F0] px-2 py-0.5 rounded border border-[#C8A27A]/30">
                <Sparkles className="w-3 h-3" />
                <span>Exclusive Representation</span>
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl border border-[#E2E0D8] hover:bg-[#F5F4EF] text-[#555] hover:text-[#171717] transition-colors cursor-pointer"
              title="Share listing"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={handlePrint}
              className="p-2 rounded-xl border border-[#E2E0D8] hover:bg-[#F5F4EF] text-[#555] hover:text-[#171717] transition-colors cursor-pointer"
              title="Print Brochure Specification"
            >
              <Printer className="w-4 h-4" />
            </button>

            <button
              onClick={() => onToggleFavorite(property.id)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#8C6D46] text-white border-[#8C6D46]'
                  : 'border-[#E2E0D8] hover:bg-[#F5F4EF] text-[#555]'
              }`}
              title="Save to favorites"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#F0EFEA] hover:bg-[#E2E0D8] text-[#171717] transition-colors cursor-pointer ml-2"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 md:p-8 space-y-8 overflow-y-auto">
          
          {/* Main Title & Price Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E8E6DF] pb-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-semibold text-[#8C6D46] uppercase tracking-wider mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{property.location.neighborhood}, {property.location.city}, {property.location.state || property.location.country}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171717] font-serif-heading">
                {property.title}
              </h1>
              <p className="text-[#66635B] text-sm mt-1 max-w-3xl italic">
                "{property.tagline}"
              </p>
            </div>

            <div className="lg:text-right shrink-0">
              <div className="text-xs text-[#8F8C82] uppercase tracking-wider font-semibold">
                Offering Price
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-[#171717] font-serif-heading">
                {formatPrice(property.financials.price, currency)}
                {isRent && (
                  <span className="text-sm font-normal text-[#737067] ml-1 font-sans">
                    /{property.financials.rentPeriod || 'month'}
                  </span>
                )}
              </div>
              <div className="text-xs text-[#737067] mt-0.5">
                Approx. ${formatNumber(property.financials.pricePerSqft)} / sq ft
              </div>
            </div>
          </div>

          {/* Photo Gallery Collage */}
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 h-[340px] sm:h-[440px] rounded-2xl overflow-hidden">
              {/* Primary Large Image */}
              <div 
                onClick={() => onOpenGallery(property, 0)}
                className="md:col-span-2 relative group cursor-pointer overflow-hidden bg-[#E8E6DF]"
              >
                <img
                  src={property.images[0]?.url}
                  alt={property.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-md">
                  {property.images[0]?.caption}
                </div>
              </div>

              {/* Secondary 2 Images */}
              <div className="hidden md:flex flex-col gap-2.5">
                {property.images.slice(1, 3).map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => onOpenGallery(property, idx + 1)}
                    className="relative flex-1 group cursor-pointer overflow-hidden bg-[#E8E6DF] rounded-xl"
                  >
                    <img
                      src={img.url}
                      alt={img.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                  </div>
                ))}
              </div>

              {/* Secondary 2 Images */}
              <div className="hidden md:flex flex-col gap-2.5">
                {property.images.slice(3, 5).map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => onOpenGallery(property, idx + 3)}
                    className="relative flex-1 group cursor-pointer overflow-hidden bg-[#E8E6DF] rounded-xl"
                  >
                    <img
                      src={img.url}
                      alt={img.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            {/* "View All Photos" Action Pill */}
            <button
              onClick={() => onOpenGallery(property, 0)}
              className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-[#171717] px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg border border-[#E2E0D8] backdrop-blur-md flex items-center space-x-2 transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4 text-[#8C6D46]" />
              <span>View All {property.images.length} High-Res Photos</span>
            </button>
          </div>

          {/* Key Specifications Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-[#E2E0D8]">
              <div className="flex items-center space-x-2 text-xs text-[#8F8C82] mb-1">
                <Bed className="w-4 h-4 text-[#8C6D46]" />
                <span>Bedrooms</span>
              </div>
              <div className="text-xl font-bold text-[#171717]">
                {property.specs.bedrooms} Suites
              </div>
              <div className="text-[11px] text-[#8F8C82]">All with private ensuite</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E2E0D8]">
              <div className="flex items-center space-x-2 text-xs text-[#8F8C82] mb-1">
                <Bath className="w-4 h-4 text-[#8C6D46]" />
                <span>Bathrooms</span>
              </div>
              <div className="text-xl font-bold text-[#171717]">
                {property.specs.bathrooms} Full {property.specs.halfBaths ? `+ ${property.specs.halfBaths} Half` : ''}
              </div>
              <div className="text-[11px] text-[#8F8C82]">Designer marble finishes</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E2E0D8]">
              <div className="flex items-center space-x-2 text-xs text-[#8F8C82] mb-1">
                <Maximize2 className="w-4 h-4 text-[#8C6D46]" />
                <span>Interior Area</span>
              </div>
              <div className="text-xl font-bold text-[#171717]">
                {property.specs.sqft.toLocaleString()} <span className="text-xs font-normal text-[#8F8C82]">sq ft</span>
              </div>
              <div className="text-[11px] text-[#8F8C82]">{property.specs.sqm} m²</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E2E0D8]">
              <div className="flex items-center space-x-2 text-xs text-[#8F8C82] mb-1">
                <Calendar className="w-4 h-4 text-[#8C6D46]" />
                <span>Year Built</span>
              </div>
              <div className="text-xl font-bold text-[#171717]">
                {property.specs.yearBuilt}
              </div>
              <div className="text-[11px] text-[#8F8C82]">
                {property.specs.yearRenovated ? `Renovated ${property.specs.yearRenovated}` : 'New Construction'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E2E0D8]">
              <div className="flex items-center space-x-2 text-xs text-[#8F8C82] mb-1">
                <Car className="w-4 h-4 text-[#8C6D46]" />
                <span>Garage</span>
              </div>
              <div className="text-xl font-bold text-[#171717]">
                {property.specs.garageSpaces} Vehicles
              </div>
              <div className="text-[11px] text-[#8F8C82]">EV charging bays</div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E2E0D8]">
              <div className="flex items-center space-x-2 text-xs text-[#8F8C82] mb-1">
                <Zap className="w-4 h-4 text-[#8C6D46]" />
                <span>Energy Rating</span>
              </div>
              <div className="text-xl font-bold text-[#171717] flex items-center space-x-1">
                <span className="text-emerald-700 font-bold">{property.energyRating}</span>
                <span className="text-[11px] font-normal text-[#8F8C82]">Certified</span>
              </div>
              <div className="text-[11px] text-[#8F8C82]">High efficiency systems</div>
            </div>
          </div>

          {/* Main 2-Column Section: Narrative & Specifications VS Broker & Viewing Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left 8 Cols: Architectural Overview, Highlights, Amenities, Floor Plan, Neighborhood */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Architectural Narrative */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E0D8]">
                <h3 className="text-xl font-bold text-[#171717] font-serif-heading mb-4">
                  Architectural Narrative & Design Overview
                </h3>
                <p className="text-[#4F4D47] text-sm sm:text-base leading-relaxed">
                  {property.description}
                </p>

                {/* Key Highlights Checklist */}
                <div className="mt-6 pt-6 border-t border-[#F0EFEA]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] mb-3">
                    Curated Architectural Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {property.architecturalHighlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs text-[#403E39]">
                        <div className="w-4 h-4 rounded-full bg-[#FBF7F0] border border-[#C8A27A]/40 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-[#8C6D46]" />
                        </div>
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Categorized Amenities */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E0D8]">
                <h3 className="text-xl font-bold text-[#171717] font-serif-heading mb-6">
                  Comprehensive Amenities & Estate Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {property.amenityCategories.map((cat, idx) => (
                    <div key={idx} className="space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717] border-b border-[#F0EFEA] pb-1.5 flex items-center justify-between">
                        <span>{cat.category}</span>
                        <span className="text-[10px] text-[#8F8C82] font-mono">0{idx + 1}</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {cat.items.map((item, i) => (
                          <li key={i} className="text-xs text-[#57554F] flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A27A]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Floor Plan Preview */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E0D8]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#171717] font-serif-heading">
                      Architectural Floor Plan
                    </h3>
                    <p className="text-xs text-[#737067]">
                      Detailed spatial dimensions and level-by-level layout schematic
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenGallery(property, 0)}
                    className="text-xs font-bold text-[#8C6D46] hover:text-[#6E5332] flex items-center space-x-1"
                  >
                    <span>Expand Schematic</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div 
                  onClick={() => onOpenGallery(property, 0)}
                  className="aspect-16/9 bg-[#F0EFEA] rounded-xl overflow-hidden cursor-pointer border border-[#E2E0D8] group relative"
                >
                  <img
                    src={property.floorPlanUrl}
                    alt="Floor Plan Schematic"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-xl text-xs font-bold text-[#171717] shadow-md flex items-center space-x-1.5">
                      <Eye className="w-4 h-4 text-[#8C6D46]" />
                      <span>Click to View Full Dimension Blueprints</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Location & Neighborhood Highlights */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E0D8]">
                <h3 className="text-xl font-bold text-[#171717] font-serif-heading mb-2">
                  Location & Private Neighborhood Profile
                </h3>
                <p className="text-xs text-[#737067] mb-6">
                  {property.location.address}, {property.location.city}, {property.location.zipCode}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.location.nearbyHighlights.map((poi, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E2E0D8] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D46] block">
                          {poi.category}
                        </span>
                        <span className="text-xs font-semibold text-[#171717]">
                          {poi.name}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#737067] bg-white px-2 py-1 rounded-md border border-[#E8E6DF]">
                        {poi.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial & Mortgage Calculator (For Sale Properties) */}
              {!isRent && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E0D8]">
                  <div className="flex items-center space-x-2 mb-2">
                    <Calculator className="w-5 h-5 text-[#8C6D46]" />
                    <h3 className="text-xl font-bold text-[#171717] font-serif-heading">
                      Mortgage & Ownership Cost Estimator
                    </h3>
                  </div>
                  <p className="text-xs text-[#737067] mb-6">
                    Estimate your monthly commitment including principal, interest, property taxes, and estate fees.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Sliders */}
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-[#555]">Down Payment: {downPaymentPercent}%</span>
                          <span className="text-[#171717] font-bold">
                            {formatPrice(mortgageCalc.downPaymentAmount, currency)}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={50}
                          step={5}
                          value={downPaymentPercent}
                          onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                          className="w-full h-2 bg-[#E8E6DF] rounded-lg appearance-none cursor-pointer accent-[#1C1B1A]"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-[#555]">Interest Rate</span>
                          <span className="text-[#171717] font-bold">{interestRate}%</span>
                        </div>
                        <input
                          type="range"
                          min={3.5}
                          max={9.0}
                          step={0.25}
                          value={interestRate}
                          onChange={(e) => setInterestRate(Number(e.target.value))}
                          className="w-full h-2 bg-[#E8E6DF] rounded-lg appearance-none cursor-pointer accent-[#1C1B1A]"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-[#555]">Loan Term</span>
                          <span className="text-[#171717] font-bold">{loanTerm} Years</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setLoanTerm(15)}
                            className={`py-1.5 rounded-lg text-xs font-semibold border ${
                              loanTerm === 15 ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555]'
                            }`}
                          >
                            15 Years Fixed
                          </button>
                          <button
                            onClick={() => setLoanTerm(30)}
                            className={`py-1.5 rounded-lg text-xs font-semibold border ${
                              loanTerm === 30 ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555]'
                            }`}
                          >
                            30 Years Fixed
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Breakdown Result Card */}
                    <div className="bg-[#FAF9F6] p-5 rounded-2xl border border-[#E2E0D8] flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D46]">
                          Estimated Total Monthly Payment
                        </span>
                        <div className="text-3xl font-bold text-[#171717] font-serif-heading mt-1">
                          {formatPrice(mortgageCalc.totalMonthlyPayment, currency)}
                          <span className="text-xs font-normal text-[#737067]"> /mo</span>
                        </div>

                        <div className="mt-4 space-y-2 text-xs border-t border-[#E8E6DF] pt-3">
                          <div className="flex justify-between text-[#555]">
                            <span>Principal & Interest:</span>
                            <span className="font-semibold text-[#171717]">
                              {formatPrice(mortgageCalc.monthlyPrincipalAndInterest, currency)}
                            </span>
                          </div>
                          <div className="flex justify-between text-[#555]">
                            <span>Estimated Property Tax:</span>
                            <span className="font-semibold text-[#171717]">
                              {formatPrice(mortgageCalc.monthlyPropertyTax, currency)}
                            </span>
                          </div>
                          <div className="flex justify-between text-[#555]">
                            <span>Home Insurance:</span>
                            <span className="font-semibold text-[#171717]">
                              {formatPrice(mortgageCalc.monthlyInsurance, currency)}
                            </span>
                          </div>
                          <div className="flex justify-between text-[#555]">
                            <span>Monthly HOA / Estate Fees:</span>
                            <span className="font-semibold text-[#171717]">
                              {formatPrice(mortgageCalc.hoaMonthly, currency)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-[10px] text-[#8F8C82] mt-3">
                        *Estimates for informational purposes only. Consult private banking advisors for verified debt terms.
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Right 4 Cols: Senior Broker Contact & Private Showing Scheduling Card */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Assigned Senior Advisor Card */}
              <div className="bg-white p-6 rounded-2xl border border-[#E2E0D8] shadow-sm sticky top-24">
                <div className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] mb-3">
                  Exclusively Represented By
                </div>

                <div className="flex items-center space-x-3.5 mb-4">
                  <img
                    src={property.agent.avatar}
                    alt={property.agent.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#C8A27A]"
                  />
                  <div>
                    <h4 className="font-bold text-[#171717] text-base font-serif-heading">
                      {property.agent.name}
                    </h4>
                    <p className="text-xs text-[#737067]">{property.agent.title}</p>
                    <p className="text-[11px] text-[#8F8C82] font-mono">{property.agent.licenseNumber}</p>
                  </div>
                </div>

                <p className="text-xs text-[#57554F] leading-relaxed mb-4 pb-4 border-b border-[#F0EFEA]">
                  {property.agent.bio}
                </p>

                {/* Direct Contact Links */}
                <div className="space-y-2 mb-5">
                  <a
                    href={`tel:${property.agent.phone}`}
                    className="w-full py-2 px-3 rounded-xl bg-[#FAF9F6] hover:bg-[#F5F4EF] border border-[#E2E0D8] text-xs font-semibold text-[#171717] flex items-center justify-between transition-colors"
                  >
                    <span className="flex items-center space-x-2">
                      <Phone className="w-3.5 h-3.5 text-[#8C6D46]" />
                      <span>{property.agent.phone}</span>
                    </span>
                    <span className="text-[10px] text-[#8F8C82] uppercase">Direct</span>
                  </a>

                  <a
                    href={`https://wa.me/${property.agent.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%2C%20I%20am%20inquiring%20about%20${encodeURIComponent(property.title)}%20(${property.referenceCode})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-xs font-semibold text-[#128C7E] flex items-center justify-between transition-colors"
                  >
                    <span className="flex items-center space-x-2">
                      <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>WhatsApp Direct Client Chat</span>
                    </span>
                    <span className="text-[10px] font-bold uppercase">Online</span>
                  </a>

                  <a
                    href={`mailto:${property.agent.email}?subject=Inquiry%20regarding%20${encodeURIComponent(property.title)}`}
                    className="w-full py-2 px-3 rounded-xl bg-[#FAF9F6] hover:bg-[#F5F4EF] border border-[#E2E0D8] text-xs font-semibold text-[#171717] flex items-center justify-between transition-colors"
                  >
                    <span className="flex items-center space-x-2">
                      <Mail className="w-3.5 h-3.5 text-[#8C6D46]" />
                      <span>{property.agent.email}</span>
                    </span>
                    <span className="text-[10px] text-[#8F8C82] uppercase">Email</span>
                  </a>
                </div>

                {/* Primary CTA Buttons */}
                <div className="space-y-2.5">
                  <button
                    onClick={() => onOpenScheduleViewing(property)}
                    className="w-full py-3 bg-[#1C1B1A] hover:bg-[#33312E] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#C8A27A]" />
                    <span>Book Private Showing</span>
                  </button>

                  <button
                    onClick={() => onOpenInquiry(property)}
                    className="w-full py-2.5 bg-white hover:bg-[#FAF9F6] text-[#171717] border border-[#DDD9CE] hover:border-[#1C1B1A] rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#8C6D46]" />
                    <span>Request Digital Brochure</span>
                  </button>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0EFEA] text-[11px] text-[#8F8C82] text-center">
                  Discreet representation guaranteed under strict Non-Disclosure Protocol.
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
