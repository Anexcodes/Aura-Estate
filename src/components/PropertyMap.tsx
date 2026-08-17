import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Property, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { Layers, Compass, Maximize2, Sparkles, MapPin, Bed, Bath, ArrowUpRight } from 'lucide-react';

interface PropertyMapProps {
  properties: Property[];
  selectedProperty: Property | null;
  onSelectProperty: (property: Property) => void;
  currency: Currency;
  isFullView?: boolean;
}

type MapLayerType = 'light' | 'dark' | 'satellite';

const TILE_SERVERS: Record<MapLayerType, { url: string; attribution: string }> = {
  light: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>'
  },
  dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>'
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri'
  }
};

export const PropertyMap: React.FC<PropertyMapProps> = ({
  properties,
  selectedProperty,
  onSelectProperty,
  currency,
  isFullView = false
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const [activeLayer, setActiveLayer] = useState<MapLayerType>('light');
  const [activePopupProperty, setActivePopupProperty] = useState<Property | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [36.5, -50.0],
        zoom: 3,
        zoomControl: false,
        attributionControl: false
      });

      // Custom zoom control in bottom right
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Add Tile Layer
      const tile = L.tileLayer(TILE_SERVERS[activeLayer].url, {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);

      tileLayerRef.current = tile;

      const markersGroup = L.layerGroup().addTo(map);
      markersLayerRef.current = markersGroup;

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Tile Layer when user toggles
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    if (tileLayerRef.current) {
      mapInstanceRef.current.removeLayer(tileLayerRef.current);
    }
    const newTile = L.tileLayer(TILE_SERVERS[activeLayer].url, {
      maxZoom: 19,
      subdomains: 'abcd'
    }).addTo(mapInstanceRef.current);
    tileLayerRef.current = newTile;
  }, [activeLayer]);

  // Update Markers when properties change
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    if (properties.length === 0) return;

    const bounds: L.LatLngExpression[] = [];

    properties.forEach((prop) => {
      const [lat, lng] = prop.location.coordinates;
      bounds.push([lat, lng]);

      const priceLabel = formatPrice(prop.financials.price, currency, true);
      const isSelected = selectedProperty?.id === prop.id;

      // Custom HTML Marker Element
      const customIcon = L.divIcon({
        className: 'custom-property-marker-wrapper',
        html: `
          <div class="cursor-pointer transition-all duration-200 transform ${
            isSelected ? 'scale-110 z-50' : 'hover:scale-105'
          }">
            <div class="px-2.5 py-1 rounded-full text-[11px] font-bold tracking-tight shadow-lg flex items-center space-x-1 border ${
              isSelected
                ? 'bg-[#8C6D46] text-white border-white ring-2 ring-[#8C6D46]'
                : prop.status === 'for-rent'
                ? 'bg-[#1C1B1A] text-white border-[#3A3835]'
                : 'bg-white text-[#171717] border-[#C8A27A]'
            }">
              <span>${priceLabel}</span>
              ${prop.status === 'for-rent' ? '<span class="text-[9px] opacity-75">/mo</span>' : ''}
            </div>
            <div class="w-2 h-2 bg-current rotate-45 mx-auto -mt-1 ${
              isSelected
                ? 'text-[#8C6D46]'
                : prop.status === 'for-rent'
                ? 'text-[#1C1B1A]'
                : 'text-white'
            }"></div>
          </div>
        `,
        iconSize: [60, 30],
        iconAnchor: [30, 28]
      });

      const marker = L.marker([lat, lng], { icon: customIcon });

      marker.on('click', () => {
        setActivePopupProperty(prop);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([lat, lng], Math.max(mapInstanceRef.current.getZoom(), 11), {
            animate: true
          });
        }
      });

      markersLayerRef.current?.addLayer(marker);
    });

    // Fit bounds if multiple properties
    if (bounds.length > 0 && mapInstanceRef.current) {
      if (bounds.length === 1) {
        mapInstanceRef.current.setView(bounds[0], 12);
      } else {
        mapInstanceRef.current.fitBounds(L.latLngBounds(bounds), {
          padding: [50, 50],
          maxZoom: 12
        });
      }
    }
  }, [properties, selectedProperty, currency]);

  // Recenter map bounds
  const handleRecenter = () => {
    if (!mapInstanceRef.current || properties.length === 0) return;
    const bounds = properties.map((p) => p.location.coordinates as [number, number]);
    mapInstanceRef.current.fitBounds(L.latLngBounds(bounds), {
      padding: [60, 60],
      maxZoom: 12
    });
  };

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-[#E2E0D8] bg-[#E8E6DF] ${
      isFullView ? 'h-[750px]' : 'h-[600px]'
    }`}>
      {/* Map Canvas */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Top Map Control Bar */}
      <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
        {/* Layer Switcher */}
        <div className="bg-white/90 backdrop-blur-md rounded-xl p-1 shadow-md border border-[#E2E0D8] flex items-center space-x-1 text-xs">
          <button
            onClick={() => setActiveLayer('light')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
              activeLayer === 'light' ? 'bg-[#1C1B1A] text-white shadow-xs' : 'text-[#555] hover:text-[#171717]'
            }`}
          >
            Architectural
          </button>
          <button
            onClick={() => setActiveLayer('satellite')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
              activeLayer === 'satellite' ? 'bg-[#1C1B1A] text-white shadow-xs' : 'text-[#555] hover:text-[#171717]'
            }`}
          >
            Satellite
          </button>
          <button
            onClick={() => setActiveLayer('dark')}
            className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
              activeLayer === 'dark' ? 'bg-[#1C1B1A] text-white shadow-xs' : 'text-[#555] hover:text-[#171717]'
            }`}
          >
            Dark Slate
          </button>
        </div>

        {/* Fit Bounds Button */}
        <button
          onClick={handleRecenter}
          className="bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-md border border-[#E2E0D8] text-[#171717] hover:bg-white transition-colors cursor-pointer"
          title="Fit all estate markers"
        >
          <Compass className="w-4 h-4 text-[#8C6D46]" />
        </button>
      </div>

      {/* Map Legend badge */}
      <div className="absolute bottom-4 left-4 z-20 hidden sm:flex items-center space-x-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-[#E2E0D8] text-[11px] text-[#403E39]">
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white border border-[#C8A27A]"></span>
          <span className="font-medium">For Sale</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1C1B1A]"></span>
          <span className="font-medium">For Rent</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#8C6D46]"></span>
          <span className="font-medium">Selected</span>
        </div>
      </div>

      {/* Floating Property Detail Preview Card upon clicking a pin */}
      {activePopupProperty && (
        <div className="absolute bottom-4 right-4 z-30 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#E2E0D8] overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="relative aspect-16/9 w-full bg-[#E8E6DF]">
            <img
              src={activePopupProperty.images[0]?.url}
              alt={activePopupProperty.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => setActivePopupProperty(null)}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
            >
              ✕
            </button>
            <div className="absolute bottom-2 left-2">
              <span className="px-2 py-0.5 rounded bg-[#1C1B1A]/80 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider">
                {activePopupProperty.specs.propertyType}
              </span>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-baseline justify-between mb-1">
              <div className="text-lg font-bold text-[#171717] font-serif-heading">
                {formatPrice(activePopupProperty.financials.price, currency)}
                {activePopupProperty.status === 'for-rent' && (
                  <span className="text-xs font-normal text-[#737067]"> /mo</span>
                )}
              </div>
              <span className="text-xs font-semibold text-[#8C6D46]">
                {activePopupProperty.location.city}
              </span>
            </div>

            <h4 className="font-bold text-sm text-[#171717] line-clamp-1 mb-1">
              {activePopupProperty.title}
            </h4>

            <div className="flex items-center text-xs text-[#737067] mb-3">
              <MapPin className="w-3 h-3 text-[#8C6D46] mr-1 shrink-0" />
              <span className="truncate">{activePopupProperty.location.address}</span>
            </div>

            <div className="flex items-center space-x-3 text-xs text-[#555] py-2 border-t border-[#F0EFEA] mb-3">
              <span className="flex items-center space-x-1">
                <Bed className="w-3.5 h-3.5 text-[#8C6D46]" />
                <strong className="text-[#171717]">{activePopupProperty.specs.bedrooms}</strong> Beds
              </span>
              <span className="flex items-center space-x-1">
                <Bath className="w-3.5 h-3.5 text-[#8C6D46]" />
                <strong className="text-[#171717]">{activePopupProperty.specs.bathrooms}</strong> Baths
              </span>
              <span className="flex items-center space-x-1">
                <Maximize2 className="w-3.5 h-3.5 text-[#8C6D46]" />
                <strong className="text-[#171717]">{activePopupProperty.specs.sqft.toLocaleString()}</strong> sq ft
              </span>
            </div>

            <button
              onClick={() => onSelectProperty(activePopupProperty)}
              className="w-full py-2 bg-[#1C1B1A] hover:bg-[#33312E] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1 cursor-pointer"
            >
              <span>Explore Complete Estate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
