import React from 'react';
import { 
  X, 
  Heart, 
  Trash2, 
  Bed, 
  Bath, 
  Maximize2, 
  ArrowRight,
  Sparkles,
  Calendar
} from 'lucide-react';
import { Property, Currency } from '../types';
import { formatPrice } from '../utils/formatters';

interface SavedPropertiesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedProperties: Property[];
  onRemoveFavorite: (id: string) => void;
  onClearFavorites: () => void;
  onSelectProperty: (property: Property) => void;
  onOpenScheduleViewing: (property: Property) => void;
  currency: Currency;
}

export const SavedPropertiesDrawer: React.FC<SavedPropertiesDrawerProps> = ({
  isOpen,
  onClose,
  savedProperties,
  onRemoveFavorite,
  onClearFavorites,
  onSelectProperty,
  onOpenScheduleViewing,
  currency
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl border-l border-[#E2E0D8] flex flex-col animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8E6DF] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 fill-[#8C6D46] text-[#8C6D46]" />
            <h3 className="text-lg font-bold text-[#171717] font-serif-heading">
              Curated Favorites ({savedProperties.length})
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            {savedProperties.length > 0 && (
              <button
                onClick={onClearFavorites}
                className="text-xs text-[#737067] hover:text-red-700 font-semibold transition-colors cursor-pointer"
                title="Remove all saved"
              >
                Clear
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

        {/* List of Saved Properties */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {savedProperties.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FAF9F6] border border-[#E2E0D8] flex items-center justify-center mx-auto text-[#9E9B91]">
                <Heart className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-[#171717] font-serif-heading">
                Your Curated Portfolio is Empty
              </h4>
              <p className="text-xs text-[#737067] max-w-xs mx-auto">
                Click the heart icon on any estate to save residences for private comparison and scheduled viewings.
              </p>
            </div>
          ) : (
            savedProperties.map((prop) => (
              <div
                key={prop.id}
                className="bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#E2E0D8] hover:border-[#C8A27A] transition-all space-y-3"
              >
                <div className="flex space-x-3.5">
                  <div className="w-24 h-20 rounded-xl overflow-hidden bg-[#E8E6DF] shrink-0">
                    <img
                      src={prop.images[0]?.url}
                      alt={prop.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D46]">
                          {prop.location.city}
                        </span>
                        <button
                          onClick={() => onRemoveFavorite(prop.id)}
                          className="text-[#9E9B91] hover:text-red-600 transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h4 className="font-bold text-xs text-[#171717] truncate">{prop.title}</h4>
                    </div>

                    <div className="font-bold text-sm text-[#171717] font-serif-heading">
                      {formatPrice(prop.financials.price, currency)}
                      {prop.status === 'for-rent' && <span className="text-[10px] font-normal text-[#737067]"> /mo</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E8E6DF] text-xs">
                  <span className="text-[11px] text-[#737067]">
                    {prop.specs.bedrooms} Beds • {prop.specs.bathrooms} Baths • {prop.specs.sqft.toLocaleString()} sq ft
                  </span>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => {
                        onClose();
                        onOpenScheduleViewing(prop);
                      }}
                      className="p-1.5 rounded-lg bg-white border border-[#DDD9CE] hover:bg-[#1C1B1A] hover:text-white transition-colors cursor-pointer"
                      title="Schedule Viewing"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        onSelectProperty(prop);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#1C1B1A] text-white text-[11px] font-semibold hover:bg-[#33312E] transition-colors cursor-pointer"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {savedProperties.length > 0 && (
          <div className="p-6 border-t border-[#E8E6DF] bg-[#FAF9F6] space-y-2">
            <button
              onClick={() => {
                onClose();
                onOpenScheduleViewing(savedProperties[0]);
              }}
              className="w-full py-3 bg-[#1C1B1A] hover:bg-[#33312E] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Schedule Portfolio Private Showing</span>
              <ArrowRight className="w-4 h-4 text-[#C8A27A]" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
