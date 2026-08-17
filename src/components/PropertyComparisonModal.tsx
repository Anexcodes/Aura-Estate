import React from 'react';
import { 
  X, 
  Trash2, 
  Check, 
  Minus, 
  Maximize2, 
  Bed, 
  Bath, 
  MapPin, 
  ArrowUpRight,
  FileSpreadsheet
} from 'lucide-react';
import { Property, Currency } from '../types';
import { formatPrice } from '../utils/formatters';

interface PropertyComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProperties: Property[];
  onRemoveFromComparison: (id: string) => void;
  onClearComparison: () => void;
  onSelectProperty: (property: Property) => void;
  currency: Currency;
}

export const PropertyComparisonModal: React.FC<PropertyComparisonModalProps> = ({
  isOpen,
  onClose,
  comparedProperties,
  onRemoveFromComparison,
  onClearComparison,
  onSelectProperty,
  currency
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-6xl rounded-3xl shadow-2xl border border-[#E2E0D8] overflow-hidden my-auto max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8E6DF] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="w-5 h-5 text-[#8C6D46]" />
            <h3 className="text-lg font-bold text-[#171717] font-serif-heading">
              Comparative Estate Portfolio Analysis ({comparedProperties.length} Selected)
            </h3>
          </div>
          <div className="flex items-center space-x-3">
            {comparedProperties.length > 0 && (
              <button
                onClick={onClearComparison}
                className="text-xs text-[#737067] hover:text-red-700 font-semibold transition-colors cursor-pointer flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#737067] hover:text-[#171717] hover:bg-[#EAE8E0] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Table */}
        <div className="p-6 overflow-x-auto flex-1">
          {comparedProperties.length === 0 ? (
            <div className="text-center py-16">
              <FileSpreadsheet className="w-12 h-12 text-[#9E9B91] mx-auto mb-3" />
              <h4 className="text-lg font-bold text-[#171717] font-serif-heading">
                No Properties Selected For Comparison
              </h4>
              <p className="text-xs text-[#737067] mt-1 max-w-sm mx-auto">
                Click the comparison icon on any estate card to review side-by-side metrics, architectural specifications, and pricing yields.
              </p>
            </div>
          ) : (
            <div className="min-w-[700px]">
              <div className={`grid gap-4`} style={{ gridTemplateColumns: `200px repeat(${comparedProperties.length}, minmax(220px, 1fr))` }}>
                
                {/* Column Headers: Images & Title */}
                <div className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] flex items-end pb-3">
                  Estate Identity
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="space-y-2 relative bg-[#FAF9F6] p-3 rounded-2xl border border-[#E2E0D8]">
                    <button
                      onClick={() => onRemoveFromComparison(prop.id)}
                      className="absolute top-4 right-4 z-10 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                      title="Remove from comparison"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="aspect-16/10 rounded-xl overflow-hidden bg-[#E8E6DF]">
                      <img
                        src={prop.images[0]?.url}
                        alt={prop.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="font-bold text-sm text-[#171717] line-clamp-1">{prop.title}</div>
                    <div className="text-xs text-[#737067] truncate">{prop.location.city}, {prop.location.country}</div>
                  </div>
                ))}

                {/* Row: Price */}
                <div className="py-3 font-semibold text-xs text-[#171717] border-t border-[#F0EFEA]">
                  Offering Price
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="py-3 border-t border-[#F0EFEA] font-bold text-base text-[#8C6D46] font-serif-heading">
                    {formatPrice(prop.financials.price, currency)}
                    {prop.status === 'for-rent' && <span className="text-xs font-normal text-[#737067]"> /mo</span>}
                  </div>
                ))}

                {/* Row: Price per Sq Ft */}
                <div className="py-3 font-semibold text-xs text-[#171717] border-t border-[#F0EFEA]">
                  Rate per Sq Ft
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="py-3 border-t border-[#F0EFEA] text-xs text-[#403E39] font-medium">
                    ${prop.financials.pricePerSqft.toLocaleString()} / sq ft
                  </div>
                ))}

                {/* Row: Bedrooms / Bathrooms */}
                <div className="py-3 font-semibold text-xs text-[#171717] border-t border-[#F0EFEA]">
                  Bedrooms & Baths
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="py-3 border-t border-[#F0EFEA] text-xs text-[#403E39]">
                    <strong>{prop.specs.bedrooms}</strong> Beds • <strong>{prop.specs.bathrooms}</strong> Baths
                  </div>
                ))}

                {/* Row: Interior Area */}
                <div className="py-3 font-semibold text-xs text-[#171717] border-t border-[#F0EFEA]">
                  Interior Living Area
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="py-3 border-t border-[#F0EFEA] text-xs text-[#403E39]">
                    {prop.specs.sqft.toLocaleString()} sq ft ({prop.specs.sqm} m²)
                  </div>
                ))}

                {/* Row: Typology & Year */}
                <div className="py-3 font-semibold text-xs text-[#171717] border-t border-[#F0EFEA]">
                  Typology & Era
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="py-3 border-t border-[#F0EFEA] text-xs text-[#403E39]">
                    {prop.specs.propertyType} ({prop.specs.yearBuilt})
                  </div>
                ))}

                {/* Row: Garage & Grounds */}
                <div className="py-3 font-semibold text-xs text-[#171717] border-t border-[#F0EFEA]">
                  Garage & Grounds
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="py-3 border-t border-[#F0EFEA] text-xs text-[#403E39]">
                    {prop.specs.garageSpaces} Car Garage • {prop.specs.lotSizeAcres ? `${prop.specs.lotSizeAcres} Acres` : 'Private Grounds'}
                  </div>
                ))}

                {/* Row: Projected Rental Yield */}
                <div className="py-3 font-semibold text-xs text-[#171717] border-t border-[#F0EFEA]">
                  Projected Yield
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="py-3 border-t border-[#F0EFEA] text-xs font-bold text-emerald-700">
                    {prop.financials.projectedRentalYield}% Gross Est.
                  </div>
                ))}

                {/* Action Row */}
                <div className="pt-4 border-t border-[#E8E6DF]" />
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="pt-4 border-t border-[#E8E6DF]">
                    <button
                      onClick={() => {
                        onClose();
                        onSelectProperty(prop);
                      }}
                      className="w-full py-2 bg-[#1C1B1A] hover:bg-[#33312E] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <span>Explore Estate</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
