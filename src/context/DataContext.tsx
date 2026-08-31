import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  db, 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  onSnapshot 
} from '../lib/firebase';
import { 
  Project, 
  FurnitureProduct, 
  DesignCollection, 
  ConsultationBooking, 
  FavoriteItem, 
  ContactInquiry 
} from '../types';
import { 
  INITIAL_COLLECTIONS, 
  INITIAL_PROJECTS, 
  INITIAL_PRODUCTS 
} from '../data/initialData';
import { useAuth } from './AuthContext';

interface DataContextType {
  projects: Project[];
  products: FurnitureProduct[];
  collections: DesignCollection[];
  bookings: ConsultationBooking[];
  favorites: FavoriteItem[];
  loading: boolean;
  
  // Project operations
  addProject: (projectData: Omit<Project, 'id' | 'createdAt'>) => Promise<string>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  
  // Product operations
  addProduct: (productData: Omit<FurnitureProduct, 'id' | 'createdAt'>) => Promise<string>;
  updateProduct: (id: string, updates: Partial<FurnitureProduct>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  
  // Collection operations
  addCollection: (collectionData: Omit<DesignCollection, 'id' | 'createdAt'>) => Promise<string>;
  updateCollection: (id: string, updates: Partial<DesignCollection>) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;
  
  // Booking operations
  addBooking: (bookingData: Omit<ConsultationBooking, 'id' | 'createdAt' | 'status'>) => Promise<string>;
  updateBookingStatus: (id: string, status: ConsultationBooking['status'], designerAssigned?: string) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;
  
  // Favorites
  favoritesList: FavoriteItem[];
  toggleFavorite: (item: { 
    itemId: string; 
    itemType: 'project' | 'product' | 'collection'; 
    itemTitle: string; 
    itemImage: string; 
    itemSubtitle?: string; 
    itemPrice?: number; 
  }) => Promise<void>;
  isFavorite: (itemId: string) => boolean;

  // Inquiries
  sendInquiry: (inquiryData: Omit<ContactInquiry, 'id' | 'createdAt'>) => Promise<string>;
  
  // Reset demo data helper
  resetToInitialData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [products, setProducts] = useState<FurnitureProduct[]>(INITIAL_PRODUCTS);
  const [collections, setCollections] = useState<DesignCollection[]>(INITIAL_COLLECTIONS);
  const [bookings, setBookings] = useState<ConsultationBooking[]>([]);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize and listen to Firestore collections
  useEffect(() => {
    let isMounted = true;

    const initData = async () => {
      try {
        // Projects listener
        const projectsRef = collection(db, 'projects');
        const unsubProjects = onSnapshot(projectsRef, (snapshot) => {
          if (!snapshot.empty) {
            const loaded = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Project));
            if (isMounted) setProjects(loaded);
          } else {
            // Seed projects into Firestore
            INITIAL_PROJECTS.forEach(async (p) => {
              try {
                await setDoc(doc(db, 'projects', p.id), p);
              } catch (e) {
                console.warn('Seed project error:', e);
              }
            });
            if (isMounted) setProjects(INITIAL_PROJECTS);
          }
        }, (err) => {
          console.warn('Projects snapshot error, using local state:', err);
        });

        // Products listener
        const productsRef = collection(db, 'products');
        const unsubProducts = onSnapshot(productsRef, (snapshot) => {
          if (!snapshot.empty) {
            const loaded = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as FurnitureProduct));
            if (isMounted) setProducts(loaded);
          } else {
            INITIAL_PRODUCTS.forEach(async (p) => {
              try {
                await setDoc(doc(db, 'products', p.id), p);
              } catch (e) {
                console.warn('Seed product error:', e);
              }
            });
            if (isMounted) setProducts(INITIAL_PRODUCTS);
          }
        }, (err) => {
          console.warn('Products snapshot error:', err);
        });

        // Collections listener
        const collectionsRef = collection(db, 'collections');
        const unsubCollections = onSnapshot(collectionsRef, (snapshot) => {
          if (!snapshot.empty) {
            const loaded = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as DesignCollection));
            if (isMounted) setCollections(loaded);
          } else {
            INITIAL_COLLECTIONS.forEach(async (c) => {
              try {
                await setDoc(doc(db, 'collections', c.id), c);
              } catch (e) {
                console.warn('Seed collection error:', e);
              }
            });
            if (isMounted) setCollections(INITIAL_COLLECTIONS);
          }
        }, (err) => {
          console.warn('Collections snapshot error:', err);
        });

        // Bookings listener
        const bookingsRef = collection(db, 'bookings');
        const unsubBookings = onSnapshot(bookingsRef, (snapshot) => {
          if (!snapshot.empty) {
            const loaded = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as ConsultationBooking));
            if (isMounted) setBookings(loaded);
          }
        }, (err) => {
          console.warn('Bookings snapshot error:', err);
        });

        // Favorites listener
        const favsRef = collection(db, 'favorites');
        const unsubFavs = onSnapshot(favsRef, (snapshot) => {
          if (!snapshot.empty) {
            const loaded = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as FavoriteItem));
            if (isMounted) setFavorites(loaded);
          }
        }, (err) => {
          console.warn('Favorites snapshot error:', err);
        });

        setLoading(false);

        return () => {
          unsubProjects();
          unsubProducts();
          unsubCollections();
          unsubBookings();
          unsubFavs();
        };
      } catch (error) {
        console.warn('Firestore initialization error:', error);
        setLoading(false);
      }
    };

    initData();

    return () => {
      isMounted = false;
    };
  }, []);

  // CRUD for Projects
  const addProject = async (projectData: Omit<Project, 'id' | 'createdAt'>): Promise<string> => {
    const newId = `proj-${Date.now()}`;
    const newProject: Project = {
      ...projectData,
      id: newId,
      createdAt: new Date().toISOString()
    };
    
    setProjects(prev => [newProject, ...prev]);
    try {
      await setDoc(doc(db, 'projects', newId), newProject);
    } catch (err) {
      console.warn('Firestore add project warning:', err);
    }
    return newId;
  };

  const updateProject = async (id: string, updates: Partial<Project>): Promise<void> => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    try {
      await updateDoc(doc(db, 'projects', id), updates);
    } catch (err) {
      console.warn('Firestore update project warning:', err);
    }
  };

  const deleteProject = async (id: string): Promise<void> => {
    setProjects(prev => prev.filter(p => p.id !== id));
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (err) {
      console.warn('Firestore delete project warning:', err);
    }
  };

  // CRUD for Products
  const addProduct = async (productData: Omit<FurnitureProduct, 'id' | 'createdAt'>): Promise<string> => {
    const newId = `prod-${Date.now()}`;
    const newProduct: FurnitureProduct = {
      ...productData,
      id: newId,
      createdAt: new Date().toISOString()
    };
    
    setProducts(prev => [newProduct, ...prev]);
    try {
      await setDoc(doc(db, 'products', newId), newProduct);
    } catch (err) {
      console.warn('Firestore add product warning:', err);
    }
    return newId;
  };

  const updateProduct = async (id: string, updates: Partial<FurnitureProduct>): Promise<void> => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    try {
      await updateDoc(doc(db, 'products', id), updates);
    } catch (err) {
      console.warn('Firestore update product warning:', err);
    }
  };

  const deleteProduct = async (id: string): Promise<void> => {
    setProducts(prev => prev.filter(p => p.id !== id));
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (err) {
      console.warn('Firestore delete product warning:', err);
    }
  };

  // CRUD for Collections
  const addCollection = async (collectionData: Omit<DesignCollection, 'id' | 'createdAt'>): Promise<string> => {
    const newId = `col-${Date.now()}`;
    const newCol: DesignCollection = {
      ...collectionData,
      id: newId,
      createdAt: new Date().toISOString()
    };
    
    setCollections(prev => [newCol, ...prev]);
    try {
      await setDoc(doc(db, 'collections', newId), newCol);
    } catch (err) {
      console.warn('Firestore add collection warning:', err);
    }
    return newId;
  };

  const updateCollection = async (id: string, updates: Partial<DesignCollection>): Promise<void> => {
    setCollections(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    try {
      await updateDoc(doc(db, 'collections', id), updates);
    } catch (err) {
      console.warn('Firestore update collection warning:', err);
    }
  };

  const deleteCollection = async (id: string): Promise<void> => {
    setCollections(prev => prev.filter(c => c.id !== id));
    try {
      await deleteDoc(doc(db, 'collections', id));
    } catch (err) {
      console.warn('Firestore delete collection warning:', err);
    }
  };

  // Bookings
  const addBooking = async (bookingData: Omit<ConsultationBooking, 'id' | 'createdAt' | 'status'>): Promise<string> => {
    const newId = `book-${Date.now()}`;
    const newBooking: ConsultationBooking = {
      ...bookingData,
      id: newId,
      userId: user?.uid || 'guest',
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setBookings(prev => [newBooking, ...prev]);
    try {
      await setDoc(doc(db, 'bookings', newId), newBooking);
    } catch (err) {
      console.warn('Firestore add booking warning:', err);
    }
    return newId;
  };

  const updateBookingStatus = async (id: string, status: ConsultationBooking['status'], designerAssigned?: string): Promise<void> => {
    const updates: Partial<ConsultationBooking> = { status };
    if (designerAssigned) updates.designerAssigned = designerAssigned;
    
    setBookings(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
    try {
      await updateDoc(doc(db, 'bookings', id), updates);
    } catch (err) {
      console.warn('Firestore update booking warning:', err);
    }
  };

  const deleteBooking = async (id: string): Promise<void> => {
    setBookings(prev => prev.filter(b => b.id !== id));
    try {
      await deleteDoc(doc(db, 'bookings', id));
    } catch (err) {
      console.warn('Firestore delete booking warning:', err);
    }
  };

  // Favorites
  const userFavorites = user 
    ? favorites.filter(f => f.userId === user.uid)
    : favorites.filter(f => f.userId === 'local_guest');

  const isFavorite = (itemId: string): boolean => {
    const targetUserId = user ? user.uid : 'local_guest';
    return favorites.some(f => f.itemId === itemId && f.userId === targetUserId);
  };

  const toggleFavorite = async (item: { 
    itemId: string; 
    itemType: 'project' | 'product' | 'collection'; 
    itemTitle: string; 
    itemImage: string; 
    itemSubtitle?: string; 
    itemPrice?: number; 
  }): Promise<void> => {
    const currentUserId = user ? user.uid : 'local_guest';
    const existing = favorites.find(f => f.itemId === item.itemId && f.userId === currentUserId);
    
    if (existing) {
      setFavorites(prev => prev.filter(f => f.id !== existing.id));
      try {
        await deleteDoc(doc(db, 'favorites', existing.id));
      } catch (err) {
        console.warn('Firestore remove favorite warning:', err);
      }
    } else {
      const newFavId = `fav-${Date.now()}`;
      const newFav: FavoriteItem = {
        id: newFavId,
        userId: currentUserId,
        itemId: item.itemId,
        itemType: item.itemType,
        itemTitle: item.itemTitle,
        itemImage: item.itemImage,
        itemSubtitle: item.itemSubtitle,
        itemPrice: item.itemPrice,
        createdAt: new Date().toISOString()
      };
      setFavorites(prev => [newFav, ...prev]);
      try {
        await setDoc(doc(db, 'favorites', newFavId), newFav);
      } catch (err) {
        console.warn('Firestore add favorite warning:', err);
      }
    }
  };

  // Inquiries
  const sendInquiry = async (inquiryData: Omit<ContactInquiry, 'id' | 'createdAt'>): Promise<string> => {
    const newId = `inq-${Date.now()}`;
    const newInquiry: ContactInquiry = {
      ...inquiryData,
      id: newId,
      createdAt: new Date().toISOString()
    };
    try {
      await setDoc(doc(db, 'inquiries', newId), newInquiry);
    } catch (err) {
      console.warn('Firestore inquiry warning:', err);
    }
    return newId;
  };

  const resetToInitialData = async () => {
    setProjects(INITIAL_PROJECTS);
    setProducts(INITIAL_PRODUCTS);
    setCollections(INITIAL_COLLECTIONS);
    
    // Push defaults into Firestore
    for (const p of INITIAL_PROJECTS) {
      await setDoc(doc(db, 'projects', p.id), p);
    }
    for (const prod of INITIAL_PRODUCTS) {
      await setDoc(doc(db, 'products', prod.id), prod);
    }
    for (const col of INITIAL_COLLECTIONS) {
      await setDoc(doc(db, 'collections', col.id), col);
    }
  };

  return (
    <DataContext.Provider
      value={{
        projects,
        products,
        collections,
        bookings,
        favorites,
        favoritesList: userFavorites,
        loading,
        addProject,
        updateProject,
        deleteProject,
        addProduct,
        updateProduct,
        deleteProduct,
        addCollection,
        updateCollection,
        deleteCollection,
        addBooking,
        updateBookingStatus,
        deleteBooking,
        toggleFavorite,
        isFavorite,
        sendInquiry,
        resetToInitialData
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
