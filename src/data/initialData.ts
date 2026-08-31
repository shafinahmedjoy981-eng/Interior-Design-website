import { Project, FurnitureProduct, DesignCollection } from '../types';

export const INITIAL_COLLECTIONS: DesignCollection[] = [
  {
    id: 'col-living-room',
    title: 'Living Room',
    subtitle: 'Modern comfort meets elegance',
    category: 'Living Room',
    style: 'Warm Minimalist',
    description: 'Bespoke modular seating, sculptural coffee tables, and architectural wall systems tailored for open-concept entertaining and relaxed family gatherings.',
    coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    curatedBy: 'Elena Rostova, Principal Architect',
    createdAt: new Date().toISOString()
  },
  {
    id: 'col-bedroom',
    title: 'Bedroom',
    subtitle: 'Restful spaces, beautifully designed',
    category: 'Bedroom',
    style: 'Japandi',
    description: 'Sanctuary bedroom suites featuring tactile fluted wood paneling, low-profile upholstered platforms, and soothing layered ambient lighting.',
    coverImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    curatedBy: 'Marcus Vance, Head of Residential Design',
    createdAt: new Date().toISOString()
  },
  {
    id: 'col-dining-room',
    title: 'Dining Room',
    subtitle: 'Where conversations come together',
    category: 'Dining Room',
    style: 'Contemporary Luxury',
    description: 'Statement dining tables in honed travertine, sintered stone, and smoked oak, paired with ergonomic dining armchairs and ambient pendant lighting.',
    coverImage: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    curatedBy: 'Sophia Chen, Interior Architect',
    createdAt: new Date().toISOString()
  },
  {
    id: 'col-home-office',
    title: 'Home Office',
    subtitle: 'Productive spaces that inspire',
    category: 'Home Office',
    style: 'Modern Minimalist',
    description: 'Ergonomic executive desks, integrated wire-management millwork, and refined library shelving designed to empower deep focus and virtual meetings.',
    coverImage: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    curatedBy: 'Elena Rostova',
    createdAt: new Date().toISOString()
  },
  {
    id: 'col-storage-solutions',
    title: 'Storage Solutions',
    subtitle: 'Smart storage for a clutter-free home',
    category: 'Storage Solutions',
    style: 'Contemporary Luxury',
    description: 'Floor-to-ceiling walk-in wardrobes, hidden push-to-open entryway consoles, and acoustic display vitrines that maximize spatial utility without visual noise.',
    coverImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    curatedBy: 'Tariq Al-Mansoor, Millwork Specialist',
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-urban-serenity',
    title: 'Urban Serenity',
    subtitle: '4 BHK Luxury Apartment',
    category: 'Full Home',
    location: 'Bandra West, Mumbai',
    city: 'Mumbai',
    area: '3,200 sq ft',
    propertyType: '4 BHK Luxury Apartment',
    style: 'Contemporary Luxury',
    year: '2025',
    duration: '14 Weeks',
    budgetRange: '₹45,00,000 - ₹55,00,000',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'A bespoke high-rise residence overlooking the Arabian Sea, balancing rich walnut paneling with honed Italian Statuario marble. Designed for a discerning tech entrepreneur family, every room seamlessly shifts between expansive social entertaining and calm private retreats.',
    designHighlights: [
      'Custom fluted walnut media wall with concealed acoustic dampening',
      'Cove lighting integration with smart circadian rhythm dimming',
      'Integrated dry bar finished in brushed champagne brass and Calacatta gold marble',
      'Continuous micro-cement flooring with underfloor soft temperature control'
    ],
    materials: [
      'American Walnut Veneer',
      'Italian Statuario Marble',
      'Brushed Brass Accents',
      'Belgian Bouclé Upholstery',
      'Smoked Fluted Glass'
    ],
    specifications: {
      rooms: 'Living, Dining, Master Suite, 2 Kids Rooms, Home Studio & Powder Room',
      flooring: 'Engineered Chevron Oak & Statuario Slabs',
      lighting: 'Custom Architectural Recessed + Bocci Statement Pendants',
      millwork: 'Full Custom ModForma Bespoke Systems',
      colorPalette: ['#1A242B', '#E5DFD7', '#9A8478', '#D4AF37', '#F5F5F0']
    },
    designerId: 'designer-01',
    designerName: 'Elena Rostova',
    designerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'proj-warm-minimalism',
    title: 'Warm Minimalism',
    subtitle: '3 BHK Garden Apartment',
    category: 'Full Home',
    location: 'Indiranagar, Bengaluru',
    city: 'Bengaluru',
    area: '2,450 sq ft',
    propertyType: '3 BHK Garden Apartment',
    style: 'Warm Minimalist',
    year: '2025',
    duration: '10 Weeks',
    budgetRange: '₹32,00,000 - ₹38,00,000',
    coverImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'An oasis of natural light and earthy textures amidst Bengaluru’s bustling tech corridor. We stripped away excess partitions to create an interconnected ground-floor sanctuary blending raw lime plaster walls, natural oak joinery, and lush courtyard views.',
    designHighlights: [
      'Seamless floor-to-ceiling glass sliding doors framing courtyard greenery',
      'Monolithic travertine kitchen island with cantilevered breakfast perch',
      'Custom tatami-inspired guest alcove with concealed pull-out study',
      'Mineral lime-wash wall finish that diffuses soft South Indian morning light'
    ],
    materials: [
      'Natural White Oak',
      'Roman Travertine',
      'Textured Linen',
      'Limewash Plaster',
      'Matte Black Steel'
    ],
    specifications: {
      rooms: 'Open Living/Dining, Master Sanctuary, Guest Suite, Creative Atelier',
      flooring: 'Honed Kota Stone & Natural Ash Plank',
      lighting: 'Flos Architectural & Noguchi Akari Sculptural Lamps',
      millwork: 'ModForma Smart Modular Series',
      colorPalette: ['#EDE6DE', '#C5B5A5', '#3E3C38', '#8B7D6B', '#F9F8F6']
    },
    designerId: 'designer-02',
    designerName: 'Marcus Vance',
    designerAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'proj-timeless-elegance',
    title: 'Timeless Elegance',
    subtitle: 'Heritage Villa Interior',
    category: 'Full Home',
    location: 'Chhatarpur, New Delhi',
    city: 'Delhi',
    area: '5,800 sq ft',
    propertyType: 'Heritage Modern Villa',
    style: 'Timeless Elegance',
    year: '2024',
    duration: '20 Weeks',
    budgetRange: '₹85,00,000 - ₹1,10,00,000',
    coverImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'A grand farmhouse estate reimagined through classical symmetry and modern Scandinavian sensibilities. Featuring double-height coffered ceilings, hand-carved stone architraves, and tailored silk-wool carpets curated across global design ateliers.',
    designHighlights: [
      'Double-height formal drawing room with bespoke crystal-and-bronze chandelier',
      'Dual master suites with individual marble dressing salons and soaking tubs',
      'Temperature-controlled glass wine cellar and cigar lounge',
      'Private library gallery with rolling brass ladders and herringbone parquet'
    ],
    materials: [
      'Crema Marfil Marble',
      'Smoked European Oak',
      'Burnished Antique Bronze',
      'Raw Silk Wallcoverings',
      'Full-Grain Saddle Leather'
    ],
    specifications: {
      rooms: 'Grand Salon, Formal Dining, 4 En-suite Suites, Library, Wine Lounge',
      flooring: 'Versailles Pattern French Oak & Bookmatched Marble',
      lighting: 'Apparatus Studio & Tom Dixon Brass Accents',
      millwork: 'Bespoke Hand-Finished Architectural Joinery',
      colorPalette: ['#282A36', '#EADCC9', '#8C7456', '#545851', '#FFFFFF']
    },
    designerId: 'designer-01',
    designerName: 'Elena Rostova',
    designerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    featured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'proj-nordic-sanctuary',
    title: 'Nordic Sanctuary',
    subtitle: 'Penthouse Duplex',
    category: 'Full Home',
    location: 'Jubilee Hills, Hyderabad',
    city: 'Hyderabad',
    area: '4,100 sq ft',
    propertyType: 'Penthouse Duplex',
    style: 'Nordic Sanctuary',
    year: '2025',
    duration: '16 Weeks',
    budgetRange: '₹55,00,000 - ₹68,00,000',
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'Clean Scandinavian lines paired with warm subtropical materials. Features panoramic skyline glass, an open-concept chef kitchen with fluted quartz, and custom modular acoustic storage wall partitions.',
    designHighlights: [
      'Cantilevered oak floating staircase with invisible glass balustrade',
      'Indoor Japanese gravel rock garden beneath staircase light well',
      'Bespoke modular sofa suite tailored for 180-degree panoramic sunset views'
    ],
    materials: ['Nordic Birch', 'Pure White Quartz', 'Charcoal Wool Felt', 'Brushed Aluminium'],
    specifications: {
      rooms: 'Duplex Living, 3 Bedroom Suites, Rooftop Entertainment Terrace',
      flooring: 'Pale Scandinavian Ash',
      lighting: 'Louis Poulsen Architectural System',
      millwork: 'ModForma Nordic Line',
      colorPalette: ['#232B2B', '#E8ECE9', '#B0B7BD', '#667C89']
    },
    designerId: 'designer-03',
    designerName: 'Sophia Chen',
    designerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    featured: false,
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_PRODUCTS: FurnitureProduct[] = [
  {
    id: 'prod-luna-sofa',
    name: 'Luna Modular Sofa',
    category: 'Living Room',
    subcategory: 'Modular Sofas',
    style: 'Modern Minimalist',
    price: 89999,
    originalPrice: 104999,
    currency: '₹',
    inStock: true,
    leadTime: '2-3 Weeks',
    dimensions: {
      width: '280 cm',
      depth: '105 cm',
      height: '78 cm',
      seatHeight: '42 cm'
    },
    materials: ['Kiln-Dried Hardwood Frame', 'High-Resilience Memory Foam', 'Premium Bouclé Fabric', 'Brushed Steel Peg Legs'],
    colors: [
      { name: 'Oatmeal Bouclé', hex: '#E6E0D5' },
      { name: 'Deep Petrol Blue', hex: '#1C3144' },
      { name: 'Warm Charcoal', hex: '#373A3C' }
    ],
    description: 'The Luna Modular Sofa offers supreme lounge comfort with architectural proportions. Its versatile interchangeable modules allow endless configurations, from compact formal setups to expansive sectional conversation pits.',
    features: [
      'Modular connector clips hidden under seat modules',
      'Stain-resistant nanotech fabric coating',
      'Feather-down blend top cushion layer',
      'Reinforced solid hardwood frame backed by a 10-year warranty'
    ],
    careInstructions: [
      'Vacuum regularly with a soft upholstery brush',
      'Spot clean with mild water-free solvent',
      'Rotate cushions monthly for uniform wear'
    ],
    coverImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewsCount: 48,
    featured: true,
    createdBy: 'ModForma Studio',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-nora-coffee-table',
    name: 'Nora Coffee Table',
    category: 'Living Room',
    subcategory: 'Coffee Tables',
    style: 'Warm Minimalist',
    price: 24999,
    originalPrice: 29999,
    currency: '₹',
    inStock: true,
    leadTime: 'Ready to Ship',
    dimensions: {
      width: '120 cm',
      depth: '65 cm',
      height: '38 cm'
    },
    materials: ['Solid American Walnut', 'Beveled Edge Finish', 'Matte Polyurethane Protective Sealant'],
    colors: [
      { name: 'Natural Walnut', hex: '#654321' },
      { name: 'Smoked Oak', hex: '#3B2F2F' },
      { name: 'Bleached Ash', hex: '#E1D9D1' }
    ],
    description: 'Crafted with continuous grain flow and subtle floating shadow lines, the Nora Coffee Table brings organic warmth and geometric elegance to any contemporary living room.',
    features: [
      'Chamfered underslung edge for a weightless floating visual',
      'Discreet integrated slide-out storage tray for remotes & books',
      'FSC-certified sustainable solid hardwood construction'
    ],
    coverImage: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewsCount: 32,
    featured: true,
    createdBy: 'ModForma Studio',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-milo-accent-chair',
    name: 'Milo Accent Chair',
    category: 'Living Room',
    subcategory: 'Accent Chairs',
    style: 'Mid-Century Modern',
    price: 19999,
    originalPrice: 23999,
    currency: '₹',
    inStock: true,
    leadTime: '1-2 Weeks',
    dimensions: {
      width: '76 cm',
      depth: '82 cm',
      height: '84 cm',
      seatHeight: '44 cm'
    },
    materials: ['Cognac Semi-Aniline Leather', 'Solid Ash Wood Legs', 'High-Density Ergonomic Core'],
    colors: [
      { name: 'Cognac Leather', hex: '#9E472A' },
      { name: 'Olive Velvet', hex: '#556B2F' },
      { name: 'Sand Bouclé', hex: '#DCD4C4' }
    ],
    description: 'An iconic silhouette inspired by 1960s Milanese design. Milo boasts an embracing curved backrest, tactile genuine saddle leather, and precise contrast stitching.',
    features: [
      'Ergonomic lumbar slope for extended reading sessions',
      'Solid hand-turned ash wood tapered legs with bronze ferrule feet',
      'Patina develops beautifully over decades of ownership'
    ],
    coverImage: 'https://images.unsplash.com/photo-1580481077190-7361456dd06f?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1580481077190-7361456dd06f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewsCount: 57,
    featured: true,
    createdBy: 'ModForma Studio',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-aria-sideboard',
    name: 'Aria Fluted Sideboard',
    category: 'Dining Room',
    subcategory: 'Sideboards & Buffets',
    style: 'Contemporary Luxury',
    price: 34999,
    originalPrice: 42000,
    currency: '₹',
    inStock: true,
    leadTime: '2-3 Weeks',
    dimensions: {
      width: '180 cm',
      depth: '45 cm',
      height: '76 cm'
    },
    materials: ['Solid Smoked Oak Fluting', 'Honed Nero Marquina Marble Top', 'Champagne Brass Handles & Base'],
    colors: [
      { name: 'Smoked Oak / Nero Top', hex: '#2A2421' },
      { name: 'Bleached Oak / Calacatta Top', hex: '#EDE6DD' }
    ],
    description: 'The Aria Sideboard effortlessly elevates dining rooms and entry foyers. Features precision vertical fluted tambour doors that glide smoothly to reveal customizable internal shelving and cable routing.',
    features: [
      'Soft-close Austrian Blum hinges & sliders',
      'Cutouts for media wiring and AV ventilation',
      'Real natural stone top sealed against wine and water stains'
    ],
    coverImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 5.0,
    reviewsCount: 21,
    featured: true,
    createdBy: 'ModForma Studio',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-orbit-pendant',
    name: 'Orbit Sculptural Pendant Light',
    category: 'Dining Room',
    subcategory: 'Pendant Lights',
    style: 'Modern Minimalist',
    price: 8999,
    originalPrice: 11500,
    currency: '₹',
    inStock: true,
    leadTime: 'Ready to Ship',
    dimensions: {
      width: '75 cm diameter',
      depth: '75 cm',
      height: '45 cm',
    },
    materials: ['Spun Brass', 'Opal Frosted Triplex Glass', 'Braided Textile Suspension Cord'],
    colors: [
      { name: 'Brushed Brass', hex: '#C5A059' },
      { name: 'Matte Anodized Black', hex: '#1F2022' }
    ],
    description: 'A striking focal piece that diffuses warm, glare-free 2700K ambient illumination across dining surfaces and double-height stairwells.',
    features: [
      'Compatible with leading home automation dimmers (TRIAC & DALI)',
      'Adjustable 2-meter drop cable included',
      'Replaceable high-CRI 95+ warm LED module'
    ],
    coverImage: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.8,
    reviewsCount: 39,
    featured: true,
    createdBy: 'ModForma Studio',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-zeno-bed',
    name: 'Zeno Fluted Platform Bed',
    category: 'Bedroom',
    subcategory: 'Platform Beds',
    style: 'Japandi',
    price: 64999,
    originalPrice: 75000,
    currency: '₹',
    inStock: true,
    leadTime: '3 Weeks',
    dimensions: {
      width: '192 cm (King)',
      depth: '218 cm',
      height: '110 cm'
    },
    materials: ['Solid White Oak Slats', 'Fluted Headboard with Integrated LED Strip', 'High-Density Birch Slat Base'],
    colors: [
      { name: 'Natural Oak', hex: '#D6C5B3' },
      { name: 'Walnut Finish', hex: '#5D432C' }
    ],
    description: 'The Zeno Bed grounds the bedroom with architectural peace. Features extended floating side nightstand ledges and soft under-bed ambient glow channels.',
    features: [
      'Concealed wireless phone charging pads integrated into side ledges',
      'Orthopedic sprung multi-zone wooden slat foundation',
      'Whisper-quiet joinery guaranteed squeak-free'
    ],
    coverImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewsCount: 44,
    featured: false,
    createdBy: 'ModForma Studio',
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-linea-desk',
    name: 'Linea Executive Study Desk',
    category: 'Home Office',
    subcategory: 'Desks',
    style: 'Modern Minimalist',
    price: 38999,
    originalPrice: 45000,
    currency: '₹',
    inStock: true,
    leadTime: '1-2 Weeks',
    dimensions: {
      width: '160 cm',
      depth: '75 cm',
      height: '75 cm'
    },
    materials: ['Solid Walnut Desktop', 'Laser-Cut Steel Legs with Powder Coat', 'Leather Desk Mat Inlay'],
    colors: [
      { name: 'Walnut & Black Steel', hex: '#4B3621' },
      { name: 'Natural Ash & White', hex: '#EAE6E1' }
    ],
    description: 'Designed for the modern professional, Linea conceals all power cables inside magnetic leg channels and features a flush-mounted flip power console.',
    features: [
      'Integrated AC power outlets, USB-C 100W fast chargers',
      'Full-extension felt-lined document drawer with lock',
      'Scratch and water resistant micro-textured top coat'
    ],
    coverImage: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1000&q=80'
    ],
    rating: 4.9,
    reviewsCount: 29,
    featured: false,
    createdBy: 'ModForma Studio',
    createdAt: new Date().toISOString()
  }
];

export const DESIGN_SERVICES = [
  {
    id: 'srv-turnkey',
    title: 'Full Turnkey Home Interiors',
    tagline: 'End-to-end transformation from concept to handover',
    price: 'From ₹1,800 / sq ft',
    timeline: '8 - 16 Weeks',
    description: 'Complete architectural interior design, custom millwork manufacturing, procurement, lighting design, civil modifications, and curated styling with our lead designers.',
    features: [
      'Personal dedicated Principal Architect & Project Manager',
      'Photorealistic 3D VR Walkthroughs and material sample box delivered to your door',
      'Factory-finished modular carpentry with 10-year warranty',
      'Daily site supervision with digital milestone tracking app'
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'srv-modular',
    title: 'Modular Kitchens & Wardrobes',
    tagline: 'German hardware, Italian finishes, precision ergonomics',
    price: 'From ₹4,50,000 / room',
    timeline: '4 - 6 Weeks',
    description: 'Precision engineered kitchen islands, pantry pullouts, and bespoke walk-in wardrobes utilizing Blum and Hettich mechanisms with anti-scratch acrylic and veneer shutters.',
    features: [
      'Anti-termite, moisture-resistant marine ply cores',
      'Custom quartz and sintered stone countertop fabrication',
      'Smart sensor touch-to-open and internal automated LED illumination',
      '45-day guaranteed on-time installation or rent compensation'
    ],
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'srv-furniture-styling',
    title: 'Custom Furniture & Styling',
    tagline: 'Tailored sofas, dining centerpieces & curated art',
    price: 'From ₹2,00,000 / space',
    timeline: '2 - 4 Weeks',
    description: 'For clients with existing spaces looking to refresh with bespoke sofas, bespoke area rugs, museum-grade art curation, decorative lighting, and luxury furnishings.',
    features: [
      'Bespoke upholstery dimensions and fabric selection from international mills',
      'Curated art, accessories, soft cushions, and indoor plants styling',
      'White-glove delivery, assembly, and debris clearance'
    ],
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
  }
];

export const EXPERIENCE_CENTERS = [
  {
    id: 'center-mumbai',
    city: 'Mumbai',
    name: 'Bandra Design Flagship',
    address: 'Plot 42, Waterfield Road, Bandra West, Mumbai 400050',
    phone: '+91 22 4988 7700',
    hours: 'Mon - Sun: 10:30 AM - 8:30 PM',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    features: ['Live 4 BHK Mockup Apartment', 'Material & Marble Library', 'VR Design Studio']
  },
  {
    id: 'center-delhi',
    city: 'Delhi NCR',
    name: 'Mehrauli Architectural Gallery',
    address: 'Khasra 284, Near Qutub Minar, Mehrauli Design District, New Delhi 110030',
    phone: '+91 11 6822 4411',
    hours: 'Tue - Sun: 11:00 AM - 8:00 PM',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
    features: ['Heritage Villa Setup', 'Lighting & Flos Gallery', 'VIP Lounge']
  },
  {
    id: 'center-bengaluru',
    city: 'Bengaluru',
    name: 'Indiranagar Studio',
    address: '100ft Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    phone: '+91 80 4399 2200',
    hours: 'Mon - Sun: 10:30 AM - 8:30 PM',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
    features: ['Modular Kitchen Lab', 'Smart Home & Acoustic Room', 'Garden Cafe']
  }
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Priya & Karan Singhania',
    role: 'Homeowners',
    city: 'Bandra, Mumbai',
    project: 'Urban Serenity (4 BHK)',
    quote: 'ModForma Home turned our empty apartment into a warm, functional and stunning home. Every detail reflects quality and care. The 3D VR simulation made visualizing our home effortless before committing.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Rohit Mehta',
    role: 'Tech Executive',
    city: 'Indiranagar, Bengaluru',
    project: 'Warm Minimalism (3 BHK)',
    quote: 'Professional, creative, and super organized team. They delivered two weeks ahead of schedule and the modular kitchen craftsmanship is exceptional. Highly recommend their design consultations!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Ananya Shah',
    role: 'Creative Director',
    city: 'Chhatarpur, New Delhi',
    project: 'Heritage Villa Interior',
    quote: 'From design to delivery, the experience was seamless. The custom fluted walnut millwork and marble selection elevated our villa beyond what we could have imagined.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5
  }
];
