export type UserRole = 'client' | 'designer' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  phone?: string;
  city?: string;
  bio?: string;
  createdAt: string;
}

export type RoomCategory = 
  | 'Living Room'
  | 'Bedroom'
  | 'Dining Room'
  | 'Home Office'
  | 'Storage Solutions'
  | 'Kitchen & Bar'
  | 'Outdoor & Balcony';

export type DesignStyle = 
  | 'Modern Minimalist'
  | 'Contemporary Luxury'
  | 'Japandi'
  | 'Warm Minimalist'
  | 'Mid-Century Modern'
  | 'Nordic Sanctuary'
  | 'Urban Industrial'
  | 'Timeless Elegance';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: RoomCategory | 'Full Home' | 'Commercial';
  location: string;
  city: string;
  area: string; // e.g. "2,400 sq ft"
  propertyType: string; // e.g. "4 BHK Apartment", "Villa", "Penthouse"
  style: DesignStyle;
  year: string;
  duration: string; // e.g. "3 months"
  budgetRange: string; // e.g. "₹25L - ₹35L" or "$30k - $45k"
  coverImage: string;
  images: string[];
  description: string;
  designHighlights: string[];
  materials: string[];
  specifications: {
    rooms?: string;
    flooring?: string;
    lighting?: string;
    millwork?: string;
    colorPalette?: string[];
  };
  designerId: string;
  designerName: string;
  designerAvatar?: string;
  featured?: boolean;
  createdAt: string;
}

export interface FurnitureProduct {
  id: string;
  name: string;
  category: RoomCategory;
  subcategory: string; // e.g. "Modular Sofas", "Coffee Tables", "Pendant Lights"
  style: DesignStyle;
  price: number;
  originalPrice?: number;
  currency?: string; // default "₹" or "$"
  inStock: boolean;
  leadTime: string; // e.g. "2-3 weeks", "Ready to ship"
  dimensions: {
    width: string;
    depth: string;
    height: string;
    seatHeight?: string;
  };
  materials: string[];
  colors: {
    name: string;
    hex: string;
    image?: string;
  }[];
  description: string;
  features: string[];
  careInstructions?: string[];
  coverImage: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  createdBy?: string;
  createdAt: string;
}

export interface DesignCollection {
  id: string;
  title: string;
  subtitle: string;
  category: RoomCategory;
  style: DesignStyle;
  description: string;
  coverImage: string;
  productIds?: string[];
  featured?: boolean;
  curatedBy?: string;
  createdAt: string;
}

export interface ConsultationBooking {
  id: string;
  userId?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  city: string;
  experienceCenter?: string;
  roomTypes: RoomCategory[];
  propertyType: string;
  estimatedBudget: string;
  preferredDate: string;
  preferredTime: string;
  projectScope: string;
  designStylePreference: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  designerAssigned?: string;
  createdAt: string;
}

export interface FavoriteItem {
  id: string;
  userId: string;
  itemId: string;
  itemType: 'project' | 'product' | 'collection';
  itemTitle: string;
  itemImage: string;
  itemSubtitle?: string;
  itemPrice?: number;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  experienceCenter?: string;
  createdAt: string;
}

export interface FilterState {
  category: string;
  style: string;
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}
