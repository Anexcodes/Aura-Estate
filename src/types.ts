export type ListingStatus = 'for-sale' | 'for-rent' | 'under-offer' | 'sold';
export type PropertyType = 
  | 'Villa' 
  | 'Penthouse' 
  | 'Modernist Estate' 
  | 'Townhouse' 
  | 'Chalet' 
  | 'Waterfront Mansion' 
  | 'Duplex Residence' 
  | 'Architectural Compound';

export type Currency = 'USD' | 'EUR' | 'GBP' | 'AED';

export interface Agent {
  id: string;
  name: string;
  title: string;
  agency: string;
  phone: string;
  email: string;
  whatsapp: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  activeListingsCount: number;
  licenseNumber: string;
  bio: string;
  languages: string[];
}

export interface LocationInfo {
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  coordinates: [number, number]; // [lat, lng]
  walkScore?: number;
  transitScore?: number;
  nearbyHighlights: {
    category: 'Education' | 'Dining' | 'Aviation' | 'Lifestyle' | 'Nature';
    name: string;
    distance: string;
  }[];
}

export interface PropertySpecs {
  bedrooms: number;
  bathrooms: number;
  halfBaths?: number;
  sqft: number;
  sqm: number;
  lotSizeAcres?: number;
  lotSizeSqft?: number;
  yearBuilt: number;
  yearRenovated?: number;
  propertyType: PropertyType;
  garageSpaces: number;
  stories: number;
  furnishing: 'Fully Furnished' | 'Semi-Furnished' | 'Unfurnished' | 'Designer Turnkey';
}

export interface PropertyFinancials {
  price: number; // in USD base
  rentPeriod?: 'monthly' | 'weekly' | 'yearly';
  hoaMonthlyFee?: number;
  annualPropertyTax?: number;
  estimatedInsuranceAnnual?: number;
  pricePerSqft: number;
  projectedRentalYield?: number; // e.g. 5.4%
}

export interface PropertyAmenityCategory {
  category: string;
  items: string[];
}

export interface Property {
  id: string;
  referenceCode: string;
  title: string;
  tagline: string;
  status: ListingStatus;
  isFeatured: boolean;
  isExclusive: boolean;
  isNew: boolean;
  specs: PropertySpecs;
  financials: PropertyFinancials;
  location: LocationInfo;
  description: string;
  architecturalHighlights: string[];
  amenityCategories: PropertyAmenityCategory[];
  allAmenities: string[];
  images: {
    url: string;
    caption: string;
    category: 'Exterior' | 'Living Area' | 'Master Suite' | 'Kitchen' | 'Pool & Garden' | 'View' | 'Floor Plan' | 'Detail';
  }[];
  floorPlanUrl: string;
  virtualTourUrl?: string;
  videoUrl?: string;
  energyRating: 'A+' | 'A' | 'B' | 'C';
  agent: Agent;
  publishedDate: string;
}

export interface FilterState {
  status: 'all' | 'for-sale' | 'for-rent';
  propertyType: string;
  city: string;
  minPrice: number;
  maxPrice: number;
  minBedrooms: number;
  minBathrooms: number;
  minSqft: number;
  maxSqft: number;
  amenities: string[];
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'sqft-desc' | 'newest';
}

export interface InquiryFormData {
  propertyId?: string;
  propertyTitle?: string;
  agentName?: string;
  fullName: string;
  email: string;
  phone: string;
  inquiryType: 'Schedule In-Person Viewing' | 'Request Video Tour' | 'General Inquiry' | 'Request Digital Brochure' | 'Make an Offer';
  preferredDate?: string;
  preferredTime?: string;
  message: string;
  buyerType: 'Private Buyer' | 'Investor' | 'Tenant' | 'Family Office' | 'Broker Representative';
}

export interface ValuationRequestData {
  address: string;
  propertyType: PropertyType;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  condition: 'Mint / Brand New' | 'Excellent Renovated' | 'Good Condition' | 'Requires Modernization';
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}
