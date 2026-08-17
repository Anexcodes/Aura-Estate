import { Property, Agent } from '../types';

export const AGENTS: Agent[] = [
  {
    id: 'agent-1',
    name: 'Eleanor Vance-Montgomery',
    title: 'Senior Managing Director | Prime Estates',
    agency: 'Aura & Stone Private Office',
    phone: '+1 (310) 555-0192',
    email: 'e.montgomery@aurastone-estates.com',
    whatsapp: '+13105550192',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    rating: 4.98,
    reviewsCount: 64,
    activeListingsCount: 14,
    licenseNumber: 'DRE #01948201',
    bio: 'Specializing in ultra-prime residential estates and private acquisitions across Southern California and Côte d\'Azur with over $1.4B in career sales volume.',
    languages: ['English', 'French', 'Italian']
  },
  {
    id: 'agent-2',
    name: 'Julian Sterling, FRICS',
    title: 'Partner | European & UK Portfolio Head',
    agency: 'Aura & Stone Private Office',
    phone: '+44 20 7946 0918',
    email: 'j.sterling@aurastone-estates.com',
    whatsapp: '+442079460918',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    rating: 4.95,
    reviewsCount: 52,
    activeListingsCount: 9,
    licenseNumber: 'RICS #408192',
    bio: 'Advising family offices and sovereign private clients on prime central London townhouses, Swiss alpine retreats, and historic Mediterranean estates.',
    languages: ['English', 'German', 'Spanish']
  },
  {
    id: 'agent-3',
    name: 'Seraphina Chen',
    title: 'Vice President | Waterfront & Penthouse Division',
    agency: 'Aura & Stone Private Office',
    phone: '+1 (212) 555-0847',
    email: 's.chen@aurastone-estates.com',
    whatsapp: '+12125550847',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    rating: 4.99,
    reviewsCount: 88,
    activeListingsCount: 18,
    licenseNumber: 'NY-DOS #1040129',
    bio: 'Recognized as Manhattan and Miami’s leading trophy property advisor, specializing in ultra-luxury high-rise penthouses and island estates.',
    languages: ['English', 'Mandarin', 'Cantonese']
  },
  {
    id: 'agent-4',
    name: 'Alexander Lindqvist',
    title: 'Director | Alpine & Architectural Living',
    agency: 'Aura & Stone Private Office',
    phone: '+41 22 555 4910',
    email: 'a.lindqvist@aurastone-estates.com',
    whatsapp: '+41225554910',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    rating: 4.92,
    reviewsCount: 41,
    activeListingsCount: 11,
    licenseNumber: 'SVIT #99104',
    bio: 'Passionate advocate for Scandinavian minimalism, bespoke architectural compounds, and sustainable bioclimatic luxury residences.',
    languages: ['English', 'Swedish', 'French', 'German']
  }
];

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    referenceCode: 'AS-BH-802',
    title: 'The Bel Air Cantilever Residence',
    tagline: 'Architectural masterpiece commanding 270° panoramic city-to-ocean vistas',
    status: 'for-sale',
    isFeatured: true,
    isExclusive: true,
    isNew: true,
    specs: {
      bedrooms: 6,
      bathrooms: 9,
      halfBaths: 2,
      sqft: 12850,
      sqm: 1194,
      lotSizeAcres: 1.85,
      yearBuilt: 2024,
      propertyType: 'Modernist Estate',
      garageSpaces: 6,
      stories: 3,
      furnishing: 'Designer Turnkey'
    },
    financials: {
      price: 34500000,
      hoaMonthlyFee: 1450,
      annualPropertyTax: 395000,
      estimatedInsuranceAnnual: 48000,
      pricePerSqft: 2684,
      projectedRentalYield: 4.8
    },
    location: {
      address: '10740 Bellagio Road',
      neighborhood: 'Bel Air',
      city: 'Los Angeles',
      state: 'CA',
      country: 'United States',
      zipCode: '90077',
      coordinates: [34.0837, -118.4487],
      walkScore: 42,
      transitScore: 38,
      nearbyHighlights: [
        { category: 'Lifestyle', name: 'Bel-Air Country Club', distance: '0.8 miles' },
        { category: 'Dining', name: 'Spago Beverly Hills', distance: '3.2 miles' },
        { category: 'Aviation', name: 'Van Nuys Private Airport', distance: '11.5 miles' },
        { category: 'Education', name: 'Harvard-Westlake Upper School', distance: '4.1 miles' }
      ]
    },
    description: 'Conceived by internationally celebrated minimalist architects, The Bel Air Cantilever Residence is a triumph of engineering and organic modernism. Hovering weightlessly over the canyon, floor-to-ceiling Schuco motorized glass pocket doors dissolve the boundaries between indoor sanctuaries and limestone cantilevered terraces. Features a 95-foot zero-edge black basalt pool, subterranean temperature-controlled 1,200-bottle wine gallery, state-of-the-art Dolby Atmos screening room, and a wellness pavilion complete with dry cedar sauna, steam hammam, and cold plunge basin.',
    architecturalHighlights: [
      'Cantilevered steel and board-formed cast concrete structural envelope',
      '95-ft infinity-edge basalt swimming pool with underwater sound acoustics',
      'Subterranean 1,200-bottle dual-zone sommelier tasting room',
      'Full Dolby Atmos 4K private screening cinema with 12 motorized velvet recliners',
      'Poliform Varenna custom chef kitchen with Gaggenau 400-series appliances & hidden prep scullery',
      'Primary retreat featuring dual showroom dressing salons and book-matched Calacatta marble soaking tub'
    ],
    amenityCategories: [
      {
        category: 'Wellness & Spa',
        items: ['95ft Basalt Infinity Pool', 'Cedar Dry Sauna', 'Eucalyptus Steam Hammam', 'Hydrotherapy Cold Plunge', 'Private Fitness Pavilion']
      },
      {
        category: 'Entertaining & Wine',
        items: ['1,200-Bottle Wine Cellar', 'Dolby Atmos Cinema', 'Outdoor Teppanyaki & Kitchen', 'Fire Pit Lounges', 'Bespoke Cocktail Bar']
      },
      {
        category: 'Technology & Security',
        items: ['Crestron OS3 Smart Automation', 'Biometric Entry & Vault', 'Automated Pocket Glass Walls', 'Solar Battery Microgrid', '24/7 Monitored Perimeter']
      },
      {
        category: 'Automotive & Grounds',
        items: ['6-Car Gallery Garage with EV Superchargers', 'Motor Court for 10 Vehicles', 'Drought-Tolerant Native Landscaping', 'Private Olive Grove']
      }
    ],
    allAmenities: [
      'Infinity Pool', 'Wine Cellar', 'Private Cinema', 'Spa & Sauna', 'Smart Home', 'Security System', 'Garage / EV', 'Fire Pit', 'Panoramic Views', 'Gym'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
        caption: 'Twilight exterior facade featuring cantilevered master wing and infinity pool',
        category: 'Exterior'
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Great room with double-height ceiling and floor-to-ceiling motorized glazing',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Primary bedroom sanctuary with direct terrace access and ocean horizon views',
        category: 'Master Suite'
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
        caption: 'Custom Poliform kitchen with monolithic quartzite island and prep scullery',
        category: 'Kitchen'
      },
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
        caption: 'Sunken conversation pit adjacent to the heated infinity pool',
        category: 'Pool & Garden'
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
        caption: 'Spa wellness salon with dual rain showers and Calacatta marble soaking tub',
        category: 'Detail'
      }
    ],
    floorPlanUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    virtualTourUrl: 'https://my.matterport.com/show/?m=sample-matterport-tour',
    energyRating: 'A+',
    agent: AGENTS[0],
    publishedDate: '2026-07-28'
  },
  {
    id: 'prop-2',
    referenceCode: 'AS-NYC-550',
    title: 'The Central Park South Penthouse Quadplex',
    tagline: 'Crown jewel hovering 90 stories above Central Park with four private wrap terraces',
    status: 'for-sale',
    isFeatured: true,
    isExclusive: true,
    isNew: false,
    specs: {
      bedrooms: 5,
      bathrooms: 7,
      halfBaths: 2,
      sqft: 9640,
      sqm: 895,
      yearBuilt: 2022,
      propertyType: 'Penthouse',
      garageSpaces: 2,
      stories: 4,
      furnishing: 'Fully Furnished'
    },
    financials: {
      price: 42500000,
      hoaMonthlyFee: 9800,
      annualPropertyTax: 460000,
      estimatedInsuranceAnnual: 52000,
      pricePerSqft: 4408,
      projectedRentalYield: 3.9
    },
    location: {
      address: '220 Central Park South, PH 90',
      neighborhood: 'Central Park South',
      city: 'New York',
      state: 'NY',
      country: 'United States',
      zipCode: '10019',
      coordinates: [40.7667, -73.9798],
      walkScore: 99,
      transitScore: 100,
      nearbyHighlights: [
        { category: 'Nature', name: 'Central Park (Direct Access)', distance: '0.0 miles' },
        { category: 'Dining', name: 'Le Bernardin (3★ Michelin)', distance: '0.4 miles' },
        { category: 'Lifestyle', name: 'Lincoln Center for the Performing Arts', distance: '0.6 miles' },
        { category: 'Aviation', name: 'East 34th St Heliport', distance: '2.4 miles' }
      ]
    },
    description: 'Occupying the top four full floors of one of the world\'s most prestigious residential towers, this penthouse offers an unprecedented 360-degree vantage of Manhattan, Central Park, and the Hudson River. Featuring a monumental sculptural bronze staircase, private high-speed elevator access, 14-foot ceiling heights, custom French herringbone oak flooring, and four limestone loggia terraces totaling over 1,800 sq ft of outdoor space.',
    architecturalHighlights: [
      'Quadplex layout interconnected by floating bronze-clad staircase and private internal elevator',
      '1,850 sq ft of heated wrap-around outdoor loggias with panoramic park horizons',
      'Corner grand salon with monumental wood-burning fireplace and 14ft coffered ceilings',
      'Custom Smallbone of Devizes walnut kitchen with Dornbracht platinum fixtures',
      'Primary full-floor suite with dual ensuite spas, massage parlor, and customized dressing rooms',
      'Private deeded on-site valet parking and temperature-controlled wine vault'
    ],
    amenityCategories: [
      {
        category: 'Services & Amenities',
        items: ['24/7 White-Glove Doorman & Concierge', 'Private Porte-Cochère Entry', '75ft Saltwater Lap Pool', 'Chauffeur Room & Valet', 'Private Dining Room with In-House Master Chef']
      },
      {
        category: 'Interiors & Finishes',
        items: ['Floating Bronze Staircase', 'Custom Oak Herringbone Floors', 'Lutron Homeworks QS Lighting', '4 Motorized Fireplaces', 'Acoustic Soundproofing Glass']
      },
      {
        category: 'Outdoor Living',
        items: ['4 Heated Loggias', 'Integrated Outdoor Gas Grill', 'Irrigated Planters', 'Heated Limestone Flooring']
      }
    ],
    allAmenities: [
      'Panoramic Views', 'Private Elevator', 'Doorman / Concierge', 'Wrap-around Terrace', 'Fireplace', 'Wine Cellar', 'Smart Home', 'Indoor Pool Access', 'Gym'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=85',
        caption: 'Grand reception salon with unobstructed Central Park views',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85',
        caption: 'Dramatic tower perspective framing the Central Park South skyline',
        category: 'Exterior'
      },
      {
        url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
        caption: 'Upper-level library and private cocktail bar lounge',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
        caption: 'Primary bedroom sanctuary with direct corner terrace access',
        category: 'Master Suite'
      },
      {
        url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=85',
        caption: 'Bespoke Smallbone walnut and brushed bronze kitchen suite',
        category: 'Kitchen'
      }
    ],
    floorPlanUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    energyRating: 'A',
    agent: AGENTS[2],
    publishedDate: '2026-08-02'
  },
  {
    id: 'prop-3',
    referenceCode: 'AS-LDN-410',
    title: 'The Mayfair Heritage Townhouse & Garden Mews',
    tagline: 'Grade II listed Georgian residence restored to bespoke modern standards',
    status: 'for-rent',
    isFeatured: true,
    isExclusive: true,
    isNew: false,
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      halfBaths: 1,
      sqft: 7850,
      sqm: 729,
      yearBuilt: 1815,
      yearRenovated: 2024,
      propertyType: 'Townhouse',
      garageSpaces: 2,
      stories: 6,
      furnishing: 'Designer Turnkey'
    },
    financials: {
      price: 45000, // Monthly Rent in USD
      rentPeriod: 'monthly',
      hoaMonthlyFee: 850,
      pricePerSqft: 5.73,
      projectedRentalYield: 5.2
    },
    location: {
      address: '14 Upper Grosvenor Street',
      neighborhood: 'Mayfair',
      city: 'London',
      state: 'Greater London',
      country: 'United Kingdom',
      zipCode: 'W1K 7PE',
      coordinates: [51.5105, -0.1542],
      walkScore: 98,
      transitScore: 96,
      nearbyHighlights: [
        { category: 'Nature', name: 'Hyde Park (Grosvenor Gate)', distance: '0.2 miles' },
        { category: 'Dining', name: 'Claridge’s & Scott’s Mayfair', distance: '0.3 miles' },
        { category: 'Lifestyle', name: 'Bond Street Boutiques', distance: '0.5 miles' },
        { category: 'Aviation', name: 'London City Private Jet Centre', distance: '9.8 miles' }
      ]
    },
    description: 'Available for immediate tenancy, this magnificent six-storey Mayfair Georgian townhouse and adjoining private mews house harmoniously marries historic architectural period features with contemporary luxury. Features soaring ornate plasterwork ceilings, restored marble fireplaces, private passenger lift serving all six floors, subterranean indoor wellness suite with a 10m pool, gym, and cinema, plus a landscaped private courtyard garden.',
    architecturalHighlights: [
      'Six storeys serviced by passenger lift and discreet secondary staff staircase',
      'Restored Georgian cornicing, ceiling medallions, and original Regency fireplaces',
      'Subterranean wellness sanctuary with 10-metre swimming pool, vitality spa, and gym',
      'Connected 2-bedroom private Mews House for guests, security detail, or staff',
      'Secure integral double garage with direct mews access',
      'Landscaped English courtyard garden with mature topiary and outdoor heating'
    ],
    amenityCategories: [
      {
        category: 'Leisure & Wellness',
        items: ['Subterranean 10m Pool', 'Steam Room & Sauna', 'Technogym Fitness Studio', 'Wine Tasting Cellar', 'Private 8-Seat Screening Cinema']
      },
      {
        category: 'Convenience & Staff',
        items: ['Passenger Lift (All Floors)', 'Self-Contained Staff Mews', 'Commercial Grade Prep Kitchen', 'Air Conditioning Throughout', 'Underfloor Heating']
      },
      {
        category: 'Outdoor & Security',
        items: ['Private Courtyard Garden', 'Secure 2-Car Garage', 'CCTV & Banham High-Security System', 'Automated Video Entry']
      }
    ],
    allAmenities: [
      'Indoor Pool', 'Passenger Lift', 'Private Garden', 'Staff Quarters / Mews', 'Cinema Room', 'Wine Cellar', 'Spa & Sauna', 'Air Conditioning', 'Garage'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Grand first-floor drawing room with restored Georgian fireplace and chandeliers',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
        caption: 'Formal dining room seating 14 overlooking the private courtyard',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
        caption: 'Primary suite with bespoke joinery and walk-in dressing salon',
        category: 'Master Suite'
      },
      {
        url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85',
        caption: 'Subterranean wellness pool and relaxation lounge',
        category: 'Pool & Garden'
      },
      {
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
        caption: 'Landscaped private courtyard terrace with outdoor fireplace',
        category: 'Exterior'
      }
    ],
    floorPlanUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    energyRating: 'B',
    agent: AGENTS[1],
    publishedDate: '2026-07-15'
  },
  {
    id: 'prop-4',
    referenceCode: 'AS-MIA-220',
    title: 'Star Island Modernist Waterfront Estate',
    tagline: 'Private 100-foot deepwater yacht dock with Miami skyline sunset views',
    status: 'for-sale',
    isFeatured: true,
    isExclusive: true,
    isNew: false,
    specs: {
      bedrooms: 7,
      bathrooms: 9,
      halfBaths: 2,
      sqft: 14200,
      sqm: 1319,
      lotSizeAcres: 0.95,
      yearBuilt: 2023,
      propertyType: 'Waterfront Mansion',
      garageSpaces: 5,
      stories: 2,
      furnishing: 'Designer Turnkey'
    },
    financials: {
      price: 38900000,
      hoaMonthlyFee: 2200,
      annualPropertyTax: 410000,
      estimatedInsuranceAnnual: 65000,
      pricePerSqft: 2739,
      projectedRentalYield: 5.1
    },
    location: {
      address: '27 Star Island Drive',
      neighborhood: 'Star Island',
      city: 'Miami Beach',
      state: 'FL',
      country: 'United States',
      zipCode: '33139',
      coordinates: [25.7781, -80.1534],
      walkScore: 50,
      transitScore: 45,
      nearbyHighlights: [
        { category: 'Lifestyle', name: 'South Beach Ocean Drive', distance: '1.8 miles' },
        { category: 'Dining', name: 'Carbone & Joe’s Stone Crab', distance: '2.1 miles' },
        { category: 'Aviation', name: 'Miami Executive Heliport', distance: '4.5 miles' },
        { category: 'Lifestyle', name: 'Miami Beach Golf Club', distance: '3.0 miles' }
      ]
    },
    description: 'Set behind double-gated 24/7 guarded security on world-famous Star Island, this newly completed tropical modernist compound offers 100 feet of prime deepwater frontage accommodating mega-yachts up to 130 feet. Features poured terrazzo floors, teak louvers, floor-to-ceiling impact glass curtain walls, expansive rooftop sky deck, 100-ft resort-style heated pool, separate two-bedroom guest villa, and private tennis / pickleball court.',
    architecturalHighlights: [
      '100 feet of deepwater shoreline with private heavy-duty yacht slip & jet-ski lifts',
      'Resort infinity pool with integrated submerged sun loungers and swim-up bar',
      'Championship regulation tennis and pickleball court with night illumination',
      'Detached 2-bedroom guest pavilion with private kitchenette and pool access',
      'Expansive 3,000 sq ft rooftop sunset terrace with outdoor bar and hot tub',
      'Italian Boffi kitchen with dual marble islands and Sub-Zero master refrigeration'
    ],
    amenityCategories: [
      {
        category: 'Waterfront & Marine',
        items: ['100ft Deepwater Yacht Dock', 'Twin Jet-Ski Lifts', 'Biscayne Bay Direct Access', 'Kayaking & Paddleboard Launch']
      },
      {
        category: 'Athletics & Grounds',
        items: ['Lighted Tennis/Pickleball Court', '100ft Heated Resort Pool', 'Rooftop Hot Tub', 'Lush Tropical Botanical Gardens', 'Gated Motor Court']
      },
      {
        category: 'Security & Comfort',
        items: ['Star Island 24/7 Police Gatehouse', 'Private Perimeter Laser Grid', 'Full Capacity Backup Generator', 'Hurricane Impact Category 5 Glass']
      }
    ],
    allAmenities: [
      'Private Yacht Dock', 'Tennis Court', 'Waterfront Pool', 'Rooftop Terrace', 'Guest House', 'Security System', 'Smart Home', 'Garage / EV', 'Wine Cellar'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85',
        caption: 'Rear waterfront elevation showcasing yacht dock, pool, and tropical palms',
        category: 'Exterior'
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Open-concept great room with soaring ceilings overlooking Biscayne Bay',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
        caption: 'Resort pool deck with custom cabana and sun loungers',
        category: 'Pool & Garden'
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Waterfront primary master suite with wraparound glass balcony',
        category: 'Master Suite'
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85',
        caption: 'Boffi custom kitchen with dual marble islands and wine display',
        category: 'Kitchen'
      }
    ],
    floorPlanUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    energyRating: 'A+',
    agent: AGENTS[2],
    publishedDate: '2026-07-20'
  },
  {
    id: 'prop-5',
    referenceCode: 'AS-ASP-905',
    title: 'The Red Mountain Alpine Sanctuary',
    tagline: 'Ski-in / ski-out sanctuary framing the iconic Aspen Mountain ridgeline',
    status: 'for-rent',
    isFeatured: true,
    isExclusive: true,
    isNew: true,
    specs: {
      bedrooms: 6,
      bathrooms: 8,
      halfBaths: 1,
      sqft: 8900,
      sqm: 827,
      lotSizeAcres: 2.4,
      yearBuilt: 2023,
      propertyType: 'Chalet',
      garageSpaces: 3,
      stories: 3,
      furnishing: 'Fully Furnished'
    },
    financials: {
      price: 55000, // Monthly rent in USD (seasonal options available)
      rentPeriod: 'monthly',
      hoaMonthlyFee: 950,
      pricePerSqft: 6.18,
      projectedRentalYield: 6.8
    },
    location: {
      address: '730 Willoughby Way',
      neighborhood: 'Red Mountain',
      city: 'Aspen',
      state: 'CO',
      country: 'United States',
      zipCode: '81611',
      coordinates: [39.1989, -106.8285],
      walkScore: 25,
      transitScore: 40,
      nearbyHighlights: [
        { category: 'Nature', name: 'Aspen Mountain Gondola', distance: '1.2 miles' },
        { category: 'Lifestyle', name: 'The Little Nell & Matsuhisa', distance: '1.4 miles' },
        { category: 'Aviation', name: 'Aspen Pitkin County Airport (KASE)', distance: '4.8 miles' },
        { category: 'Dining', name: 'Casa Tua Aspen', distance: '1.3 miles' }
      ]
    },
    description: 'Perched on Aspen\'s coveted "Billionaire Mountain", this newly completed timber and stone alpine compound redefines mountain luxury. Boasts direct private heated ski-locker room with boot warmers, heated outdoor stone terrace with custom oversized stainless steel hot tub, outdoor wood-burning stone hearth, indoor oxygen-enriched wellness lounge, wine tasting room, and glass-encased observatory lounge.',
    architecturalHighlights: [
      'Reclaimed Douglas fir heavy timber framing with hand-cut Colorado fieldstone masonry',
      'Heated driveway, motor court, and exterior terraces for effortless winter accessibility',
      'Ski room with custom cedar lockers, commercial boot warmers, and tuning bench',
      'Oxygenated bedroom suites designed for peak high-altitude recovery and deep sleep',
      'Outdoor sunken hot tub seating 12 with direct view of Aspen Mountain illuminated runs',
      'Great room with 28-foot cathedral ceiling and massive two-sided stone fireplace'
    ],
    amenityCategories: [
      {
        category: 'Alpine Living',
        items: ['Ski-In / Ski-Out Access', 'Heated Ski & Snowboard Room', 'Commercial Boot Warmers', 'Heated Motor Court & Walkways']
      },
      {
        category: 'Recovery & Wellness',
        items: ['Oxygen-Enriched Suites', '12-Person Outdoor Hot Tub', 'Finnish Sauna & Cold Plunge', 'Private Yoga / Pilates Studio']
      },
      {
        category: 'Entertainment',
        items: ['Billiards & Game Room', 'Custom Alpine Bar', 'Stone Wine Grotto', 'Outdoor Fire Pit & Pizza Oven']
      }
    ],
    allAmenities: [
      'Ski-in / Ski-out', 'Mountain Views', 'Hot Tub', 'Sauna', 'Fireplace', 'Heated Driveway', 'Wine Cellar', 'Game Room', 'Garage'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=85',
        caption: 'Exterior alpine chalet illuminated at dusk against the snowy peaks',
        category: 'Exterior'
      },
      {
        url: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1600&q=85',
        caption: 'Cathedral great room with hand-hewn timbers and massive stone fireplace',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Dining room and gourmet kitchen framing panoramic valley views',
        category: 'Kitchen'
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Primary chalet suite with fireplace and private balcony',
        category: 'Master Suite'
      },
      {
        url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85',
        caption: 'Heated outdoor stone terrace with sunken hot tub',
        category: 'Pool & Garden'
      }
    ],
    floorPlanUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    energyRating: 'A',
    agent: AGENTS[3],
    publishedDate: '2026-07-30'
  },
  {
    id: 'prop-6',
    referenceCode: 'AS-FR-315',
    title: 'Villa Beau Rivage & Botanical Grounds',
    tagline: 'Belle Époque waterfront villa nestled in Saint-Jean-Cap-Ferrat',
    status: 'for-sale',
    isFeatured: true,
    isExclusive: true,
    isNew: false,
    specs: {
      bedrooms: 8,
      bathrooms: 10,
      halfBaths: 2,
      sqft: 11500,
      sqm: 1068,
      lotSizeAcres: 1.4,
      yearBuilt: 1912,
      yearRenovated: 2023,
      propertyType: 'Villa',
      garageSpaces: 4,
      stories: 3,
      furnishing: 'Designer Turnkey'
    },
    financials: {
      price: 28500000,
      hoaMonthlyFee: 1100,
      annualPropertyTax: 185000,
      estimatedInsuranceAnnual: 42000,
      pricePerSqft: 2478,
      projectedRentalYield: 6.2
    },
    location: {
      address: 'Avenue Denis Séméria',
      neighborhood: 'Saint-Jean-Cap-Ferrat',
      city: 'Cap Ferrat',
      state: 'Provence-Alpes-Côte d\'Azur',
      country: 'France',
      zipCode: '06230',
      coordinates: [43.6895, 7.3325],
      walkScore: 68,
      transitScore: 60,
      nearbyHighlights: [
        { category: 'Nature', name: 'Paloma Beach (Private Access)', distance: '0.3 miles' },
        { category: 'Dining', name: 'Grand-Hôtel du Cap-Ferrat', distance: '0.6 miles' },
        { category: 'Aviation', name: 'Monaco Heliport', distance: '7.2 miles' },
        { category: 'Lifestyle', name: 'Port de Saint-Jean Marina', distance: '0.4 miles' }
      ]
    },
    description: 'Set on the sun-drenched peninsula of Saint-Jean-Cap-Ferrat, Villa Beau Rivage is an extraordinary Mediterranean trophy estate. Surrounded by century-old olive groves, maritime pines, and fragrant lavender gardens, the villa features direct sea access, an Olympic-length heated saltwater pool, private funicular to the water gate, an expansive wine cellar, independent staff accommodation, and security annex.',
    architecturalHighlights: [
      'Direct private coastal footpath and private boat mooring buoy',
      'Heated saltwater infinity pool carved directly into coastal limestone rock',
      'Private funicular elevator connecting main terrace to seaside bathing platform',
      'Restored Belle Époque colonnades and neoclassical facade with modern climate control',
      'Subterranean vaulted wine grotto holding 2,500 grand cru vintages',
      'Independent 3-bedroom staff cottage and 24/7 security gatehouse'
    ],
    amenityCategories: [
      {
        category: 'Mediterranean Grounds',
        items: ['Private Sea Access & Mooring', 'Saltwater Heated Pool', 'Private Funicular', 'Historic Olive Grove', 'Al Fresco Dining Pergolas']
      },
      {
        category: 'Staff & Security',
        items: ['Independent Staff Cottage', 'Gated Perimeter with Infrared Security', 'Guard Gatehouse', 'Private 4-Car Garage']
      },
      {
        category: 'Lifestyle & Spa',
        items: ['Vaulted Wine Cellar', 'Spa & Hammam', 'Gymnasium with Sea Views', 'Sonos Outdoor Sound System']
      }
    ],
    allAmenities: [
      'Sea Views', 'Direct Sea Access', 'Private Pool', 'Wine Cellar', 'Staff Quarters', 'Private Gardens', 'Security System', 'Spa & Hammam'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
        caption: 'Seaside terrace overlooking the turquoise Mediterranean bay',
        category: 'Exterior'
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Formal salon opening to neoclassical arched terraces',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Master bedroom with double French doors and sea breezes',
        category: 'Master Suite'
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
        caption: 'Provençal gourmet kitchen with La Cornue range cooker',
        category: 'Kitchen'
      }
    ],
    floorPlanUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    energyRating: 'B',
    agent: AGENTS[0],
    publishedDate: '2026-06-12'
  },
  {
    id: 'prop-7',
    referenceCode: 'AS-DXB-108',
    title: 'The Palm Jumeirah Royal Villa',
    tagline: 'Custom contemporary beach mansion with private white sand shoreline',
    status: 'for-sale',
    isFeatured: false,
    isExclusive: true,
    isNew: true,
    specs: {
      bedrooms: 7,
      bathrooms: 9,
      halfBaths: 2,
      sqft: 15400,
      sqm: 1430,
      lotSizeAcres: 0.65,
      yearBuilt: 2024,
      propertyType: 'Waterfront Mansion',
      garageSpaces: 6,
      stories: 3,
      furnishing: 'Designer Turnkey'
    },
    financials: {
      price: 26000000,
      hoaMonthlyFee: 1800,
      annualPropertyTax: 0, // Zero property tax in Dubai
      estimatedInsuranceAnnual: 35000,
      pricePerSqft: 1688,
      projectedRentalYield: 7.2
    },
    location: {
      address: 'Frond N, Palm Jumeirah',
      neighborhood: 'Palm Jumeirah',
      city: 'Dubai',
      state: 'Dubai',
      country: 'United Arab Emirates',
      zipCode: '00000',
      coordinates: [25.1124, 55.1390],
      walkScore: 62,
      transitScore: 55,
      nearbyHighlights: [
        { category: 'Lifestyle', name: 'Atlantis The Royal & Nobu', distance: '1.2 miles' },
        { category: 'Dining', name: 'SUSHISAMBA Dubai', distance: '2.0 miles' },
        { category: 'Aviation', name: 'Dubai International Airport (DXB)', distance: '22 miles' },
        { category: 'Lifestyle', name: 'Nakheel Mall Luxury District', distance: '1.8 miles' }
      ]
    },
    description: 'An architectural statement on Palm Jumeirah’s prestigious Frond N, this brand-new contemporary residence boasts 120 feet of private white sand beachfront with views of the Dubai Marina skyline. Showcases double-height ceilings, travertine marble slab facades, elevator to all levels, rooftop sky bar with private jacuzzi, cinema, basement auto gallery, and zero-edge infinity pool seamlessly blending with the Arabian Gulf.',
    architecturalHighlights: [
      '120 feet of private pristine white sand beach frontage on the calm Arabian Gulf',
      'Basement automobile gallery with glass-walled showroom for 6 collector vehicles',
      'Panoramic rooftop sky-deck with cocktail lounge, plunge jacuzzi, and skyline views',
      'Private hydraulic passenger lift servicing basement through rooftop',
      'Bespoke Italian kitchen equipped with Gaggenau & Miele appliances',
      'Zero-edge titanium heated pool with integrated underwater sound system'
    ],
    amenityCategories: [
      {
        category: 'Beach & Marine',
        items: ['Private Beachfront', 'Infinity Edge Pool', 'Beachside Cabana', 'Rooftop Sky Jacuzzi']
      },
      {
        category: 'Automotive & Entertaining',
        items: ['6-Car Glass Auto Gallery', 'Private Dolby Cinema', 'Rooftop Cocktail Bar', 'Bespoke Wine Showcase']
      },
      {
        category: 'Smart Living',
        items: ['KNX Smart Automation', 'Elevator to All Floors', 'VRF Energy-Efficient Air Conditioning', 'Biometric Gate Access']
      }
    ],
    allAmenities: [
      'Private Beach', 'Infinity Pool', 'Rooftop Lounge', 'Auto Gallery', 'Cinema Room', 'Elevator', 'Smart Home', 'Sea Views'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
        caption: 'Contemporary facade with white sand beach and Arabian Gulf horizon',
        category: 'Exterior'
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Double-height reception hall with marble book-matched statement wall',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85',
        caption: 'Designer kitchen with waterfall quartz counters',
        category: 'Kitchen'
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Penthouse-level master bedroom with panoramic balcony',
        category: 'Master Suite'
      }
    ],
    floorPlanUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    energyRating: 'A+',
    agent: AGENTS[2],
    publishedDate: '2026-07-22'
  },
  {
    id: 'prop-8',
    referenceCode: 'AS-ZUR-602',
    title: 'The Lake Zurich Modernist Glass Pavilion',
    tagline: 'Minimalist lakefront residence with private boat house and alpine backdrop',
    status: 'for-rent',
    isFeatured: false,
    isExclusive: true,
    isNew: false,
    specs: {
      bedrooms: 4,
      bathrooms: 5,
      halfBaths: 1,
      sqft: 6200,
      sqm: 576,
      lotSizeAcres: 0.8,
      yearBuilt: 2022,
      propertyType: 'Modernist Estate',
      garageSpaces: 3,
      stories: 2,
      furnishing: 'Fully Furnished'
    },
    financials: {
      price: 28000, // Monthly Rent in USD
      rentPeriod: 'monthly',
      hoaMonthlyFee: 600,
      pricePerSqft: 4.51,
      projectedRentalYield: 4.9
    },
    location: {
      address: 'Seestrasse 142',
      neighborhood: 'Goldküste (Küsnacht)',
      city: 'Zurich',
      state: 'Zurich',
      country: 'Switzerland',
      zipCode: '8700',
      coordinates: [47.3178, 8.5812],
      walkScore: 74,
      transitScore: 82,
      nearbyHighlights: [
        { category: 'Nature', name: 'Lake Zurich (Private Direct Mooring)', distance: '0.0 miles' },
        { category: 'Dining', name: 'The Restaurant at The Dolder Grand (2★)', distance: '3.5 miles' },
        { category: 'Lifestyle', name: 'Bahnhofstrasse Zurich Luxury Shopping', distance: '4.8 miles' },
        { category: 'Aviation', name: 'Zurich Airport (ZRH)', distance: '12 miles' }
      ]
    },
    description: 'Located on the celebrated "Gold Coast" of Lake Zurich in Küsnacht, this architectural glass pavilion seamlessly fuses pure Swiss precision engineering with serene natural beauty. Features floor-to-ceiling Swiss-made triple glazing, private enclosed historic boathouse with electric launch, heated lakeside infinity plunge pool, geothermal climate systems, and private guest quarters.',
    architecturalHighlights: [
      'Direct 45-metre private lakefront with registered heritage boathouse',
      'Geothermal heat pumps with radiant underfloor heating and passive summer cooling',
      'Swiss Sky-Frame frameless sliding glass facade with electric sun shading',
      'Valcucine glass kitchen with Gaggenau appliances and built-in Teppanyaki',
      'Private wellness suite featuring Klafs Sanarium and lakeside relaxation deck'
    ],
    amenityCategories: [
      {
        category: 'Lakefront & Nautical',
        items: ['Private Boathouse & Electric Lift', 'Private Swimming Jetty', 'Lakeside Plunge Pool', 'Direct Lake Access']
      },
      {
        category: 'Eco & Engineering',
        items: ['Geothermal Heating / Cooling', 'Solar Rooftop Installation', 'Sky-Frame Acoustic Triple Glass', 'Minergie-P Certified']
      },
      {
        category: 'Comfort',
        items: ['Klafs Sanarium / Sauna', 'Wine Storage Grotto', '3-Car Underground Garage', 'Smart Security System']
      }
    ],
    allAmenities: [
      'Lakefront', 'Private Boathouse', 'Infinity Plunge Pool', 'Sauna / Spa', 'Geothermal Eco', 'Smart Home', 'Garage', 'Mountain & Water Views'
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
        caption: 'Frameless glass pavilion reflected in Lake Zurich waters at twilight',
        category: 'Exterior'
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
        caption: 'Minimalist living salon with bespoke Swiss oak joinery and fireplace',
        category: 'Living Area'
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
        caption: 'Valcucine glass kitchen looking directly over the lake',
        category: 'Kitchen'
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Master bedroom with seamless floor-to-ceiling lake vista',
        category: 'Master Suite'
      }
    ],
    floorPlanUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    energyRating: 'A+',
    agent: AGENTS[3],
    publishedDate: '2026-08-01'
  }
];

export const ESTATE_SERVICES = [
  {
    id: 'portfolio-advisory',
    icon: 'Building2',
    title: 'Asset & Portfolio Advisory',
    shortDesc: 'Strategic guidance on ultra-prime acquisitions, disposition timing, and global diversification.',
    fullDesc: 'Our private office offers bespoke intelligence for high-net-worth individuals, institutional trusts, and single family offices seeking trophy real estate diversification across global gateway hubs.',
    bullets: ['Yield & Capital Growth Analysis', 'Off-Market Sourcing & Discretion', 'Cross-Border Tax & Legal Coordination']
  },
  {
    id: 'property-management',
    icon: 'ShieldCheck',
    title: 'Bespoke Estate Governance',
    shortDesc: '24/7 proactive estate management, architectural maintenance, and white-glove staffing.',
    fullDesc: 'Complete peace of mind for absent owners and family estates. From preventive HVAC & smart-home maintenance to household staffing oversight and emergency response protocols.',
    bullets: ['Preventive Architectural Care', 'Private Staff Recruitment & Payroll', '24/7 Rapid Technical Response Team']
  },
  {
    id: 'tenancy-concierge',
    icon: 'KeyRound',
    title: 'Prime Tenancy & Concierge',
    shortDesc: 'Discreet vetting of executive tenants, lease structuring, and VIP concierge coordination.',
    fullDesc: 'Seamless end-to-end lease administration for prime residential assets, ensuring vetted high-caliber tenants, optimized yield, and rigorous property preservation.',
    bullets: ['Comprehensive Tenant Due Diligence', 'Legally Fortified Luxury Leases', 'Dedicated Tenancy Concierge Officer']
  },
  {
    id: 'valuation-appraisal',
    icon: 'TrendingUp',
    title: 'Independent Valuation & Appraisal',
    shortDesc: 'Real-time comparable sales analysis, architectural finish grading, and market positioning.',
    fullDesc: 'Accurate, bank-grade appraisals and confidential market assessments powered by exclusive proprietary transaction datasets and architectural inspection metrics.',
    bullets: ['Hedonic & Comparable Pricing Models', 'Renovation ROI Feasibility Reports', 'Official Lending & Estate Tax Audits']
  }
];
