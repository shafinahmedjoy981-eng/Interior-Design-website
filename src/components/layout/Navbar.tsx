import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  User, 
  Heart, 
  Menu, 
  X, 
  ChevronDown, 
  Phone, 
  Sparkles, 
  MapPin, 
  LogOut, 
  LayoutDashboard, 
  SlidersHorizontal,
  Compass,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { RoomCategory } from '../../types';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenAuthModal: () => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
  onOpenFavoritesDrawer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenAuthModal,
  onOpenConsultationModal,
  onOpenFavoritesDrawer
}) => {
  const { user, logout, isDesignerOrAdmin, loginAsDemoDesigner, loginAsDemoClient } = useAuth();
  const { favoritesList, products, projects } = useData();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [roomsDropdownOpen, setRoomsDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchModalOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchModalOpen]);

  const searchResults = searchQuery.trim().length > 1
    ? [
        ...products
          .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
          .map(p => ({ ...p, type: 'product' as const })),
        ...projects
          .filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.city.toLowerCase().includes(searchQuery.toLowerCase()))
          .map(p => ({ ...p, type: 'project' as const }))
      ].slice(0, 6)
    : [];

  return (
    <header id="main-navbar-header" className="sticky top-0 z-40 w-full bg-[#FAF9F6] border-b border-[#E7E2D8] transition-all">
      {/* Top Announcement & Utility Bar */}
      <div className="bg-[#0C1A24] text-gray-300 text-[11px] py-1.5 px-4 sm:px-8 flex items-center justify-between border-b border-white/10 font-normal">
        <div className="flex items-center space-x-2 truncate">
          <MapPin className="w-3 h-3 text-[#C5A059] shrink-0" />
          <span className="truncate">Experience Centers: Mumbai | Delhi NCR | Bengaluru | Pune</span>
        </div>

        <div className="flex items-center space-x-6 shrink-0">
          <button
            type="button"
            onClick={() => onOpenConsultationModal()}
            className="hover:text-white flex items-center space-x-1.5 transition text-[#C5A059]"
          >
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            <span className="font-medium">Free Design Consultation</span>
          </button>
          
          <a
            href="tel:18001234567"
            className="hidden md:flex items-center space-x-1 hover:text-white transition"
          >
            <Phone className="w-3 h-3 text-gray-400" />
            <span>1800 123 4567</span>
          </a>
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')}
          className="cursor-pointer flex flex-col group shrink-0"
        >
          <span className="text-2xl font-serif-luxury font-bold tracking-tight text-[#0C1A24] group-hover:text-[#005B60] transition">
            ModForma
          </span>
          <span className="text-[9px] uppercase tracking-[0.25em] font-medium text-gray-500 -mt-1 pl-0.5">
            H O M E
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7 text-xs font-semibold uppercase tracking-wider text-gray-700">
          {/* SHOP Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <button
              id="nav-shop-btn"
              type="button"
              onClick={() => onNavigate('products')}
              className={`flex items-center space-x-1 py-1 hover:text-[#005B60] transition ${
                currentPage === 'products' ? 'text-[#005B60] font-bold' : ''
              }`}
            >
              <span>Shop</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${shopDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {shopDropdownOpen && (
              <div className="absolute top-full left-0 w-60 bg-white rounded-xl shadow-xl border border-[#E7E2D8] py-2 mt-1 z-50 animate-fadeIn">
                <div className="px-3 py-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  Furniture Categories
                </div>
                {[
                  'Living Room',
                  'Bedroom',
                  'Dining Room',
                  'Home Office',
                  'Storage Solutions'
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      onNavigate('products', { category: cat });
                      setShopDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-medium text-gray-700 hover:bg-[#FAF5ED] hover:text-[#005B60] transition flex items-center justify-between"
                  >
                    <span>{cat}</span>
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </button>
                ))}
                <div className="border-t border-[#E7E2D8] mt-1 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('products');
                      setShopDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-[#005B60] hover:bg-[#FAF5ED]"
                  >
                    View All Furniture →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ROOMS Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setRoomsDropdownOpen(true)}
            onMouseLeave={() => setRoomsDropdownOpen(false)}
          >
            <button
              id="nav-rooms-btn"
              type="button"
              onClick={() => onNavigate('collections')}
              className={`flex items-center space-x-1 py-1 hover:text-[#005B60] transition ${
                currentPage === 'collections' ? 'text-[#005B60] font-bold' : ''
              }`}
            >
              <span>Rooms</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${roomsDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {roomsDropdownOpen && (
              <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-[#E7E2D8] py-2 mt-1 z-50">
                <div className="px-3 py-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  Curated Room Styles
                </div>
                {[
                  { name: 'Living Room', desc: 'Modular seating & lounges' },
                  { name: 'Bedroom', desc: 'Restful fluted platforms' },
                  { name: 'Dining Room', desc: 'Travertine & oak dining' },
                  { name: 'Home Office', desc: 'Integrated executive suites' },
                  { name: 'Storage Solutions', desc: 'Smart walk-in systems' }
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      onNavigate('collections', { category: item.name });
                      setRoomsDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-[#FAF5ED] transition group"
                  >
                    <p className="text-xs font-semibold text-gray-800 group-hover:text-[#005B60]">{item.name}</p>
                    <p className="text-[10px] text-gray-400">{item.desc}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            id="nav-collections-btn"
            type="button"
            onClick={() => onNavigate('collections')}
            className={`py-1 hover:text-[#005B60] transition ${
              currentPage === 'collections' ? 'text-[#005B60] font-bold' : ''
            }`}
          >
            Collections
          </button>

          <button
            id="nav-services-btn"
            type="button"
            onClick={() => onNavigate('services')}
            className={`py-1 hover:text-[#005B60] transition ${
              currentPage === 'services' ? 'text-[#005B60] font-bold' : ''
            }`}
          >
            Design Services
          </button>

          <button
            id="nav-projects-btn"
            type="button"
            onClick={() => onNavigate('projects')}
            className={`py-1 hover:text-[#005B60] transition ${
              currentPage === 'projects' ? 'text-[#005B60] font-bold' : ''
            }`}
          >
            Projects
          </button>

          <button
            id="nav-about-btn"
            type="button"
            onClick={() => onNavigate('about')}
            className={`py-1 hover:text-[#005B60] transition ${
              currentPage === 'about' ? 'text-[#005B60] font-bold' : ''
            }`}
          >
            About Us
          </button>
        </nav>

        {/* Action Controls & Profile Right */}
        <div className="flex items-center space-x-4">
          {/* Search Trigger */}
          <button
            id="nav-search-trigger"
            type="button"
            onClick={() => setSearchModalOpen(true)}
            className="p-2 text-gray-700 hover:text-[#005B60] hover:bg-gray-100 rounded-full transition"
            title="Search projects & furniture"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Favorites / Wishlist */}
          <button
            id="nav-fav-trigger"
            type="button"
            onClick={onOpenFavoritesDrawer}
            className="relative p-2 text-gray-700 hover:text-[#005B60] hover:bg-gray-100 rounded-full transition"
            title="Saved Wishlist"
          >
            <Heart className="w-4 h-4" />
            {favoritesList.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#005B60] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {favoritesList.length}
              </span>
            )}
          </button>

          {/* User Profile Menu */}
          <div className="relative">
            {user ? (
              <div>
                <button
                  id="nav-user-profile-btn"
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center space-x-1.5 p-1 text-gray-700 hover:text-[#005B60] rounded-full hover:bg-gray-100 transition"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="w-7 h-7 rounded-full object-cover ring-1 ring-[#005B60]" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#005B60] text-white flex items-center justify-center text-xs font-semibold">
                      {user.displayName.charAt(0).toUpperCase()}
                    </div>
                  )}
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-[#E7E2D8] py-2 z-50">
                    <div className="px-4 py-2 border-b border-[#E7E2D8]">
                      <p className="text-xs font-semibold text-gray-900 truncate">{user.displayName}</p>
                      <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                      <span className={`inline-block mt-1 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                        user.role === 'designer' ? 'bg-amber-100 text-amber-800' : 'bg-teal-100 text-teal-800'
                      }`}>
                        {user.role === 'designer' ? 'Lead Designer' : 'Client Profile'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('profile');
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-gray-700 hover:bg-[#FAF5ED] flex items-center space-x-2"
                    >
                      <User className="w-3.5 h-3.5 text-gray-400" />
                      <span>My Profile & Bookings</span>
                    </button>

                    {isDesignerOrAdmin && (
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate('designer-cms');
                          setUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-[#005B60] hover:bg-[#FAF5ED] flex items-center space-x-2"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5 text-[#005B60]" />
                        <span>Designer Studio CMS</span>
                      </button>
                    )}

                    <div className="border-t border-[#E7E2D8] my-1" />

                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center space-x-2"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                id="nav-signin-trigger"
                type="button"
                onClick={onOpenAuthModal}
                className="p-2 text-gray-700 hover:text-[#005B60] hover:bg-gray-100 rounded-full transition"
                title="Sign In / Register"
              >
                <User className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Designer Mode Quick Switcher or Book Consultation */}
          {isDesignerOrAdmin ? (
            <button
              id="nav-designer-cms-badge-btn"
              type="button"
              onClick={() => onNavigate('designer-cms')}
              className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#005B60] hover:bg-[#00484C] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition shadow-sm"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Studio CMS</span>
            </button>
          ) : (
            <button
              id="nav-book-consult-cta-btn"
              type="button"
              onClick={() => onOpenConsultationModal()}
              className="hidden sm:inline-flex items-center space-x-1 px-4 py-2 bg-[#0C1A24] hover:bg-[#162C3D] text-white text-xs font-medium uppercase tracking-wider rounded-lg transition shadow"
            >
              <span>Book Consultation</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-gray-900 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-t border-[#E7E2D8] px-6 py-5 space-y-4 shadow-lg animate-fadeIn">
          <div className="flex flex-col space-y-3 text-sm font-semibold uppercase tracking-wider text-gray-800">
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-[#005B60]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('collections');
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-[#005B60]"
            >
              Collections & Rooms
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('products');
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-[#005B60]"
            >
              Furniture Shop
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('projects');
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-[#005B60]"
            >
              Completed Projects
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('services');
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-[#005B60]"
            >
              Design Services
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('about');
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-[#005B60]"
            >
              About Studio
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                setMobileMenuOpen(false);
              }}
              className="text-left py-1 hover:text-[#005B60]"
            >
              Experience Centers & Contact
            </button>

            {isDesignerOrAdmin && (
              <button
                type="button"
                onClick={() => {
                  onNavigate('designer-cms');
                  setMobileMenuOpen(false);
                }}
                className="text-left py-1 text-[#005B60] font-bold flex items-center space-x-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Designer Studio CMS</span>
              </button>
            )}
          </div>

          <div className="pt-3 border-t border-[#E7E2D8] flex flex-col space-y-2">
            <button
              type="button"
              onClick={() => {
                onOpenConsultationModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 bg-[#005B60] text-white text-xs font-semibold uppercase tracking-wider rounded-xl text-center"
            >
              Book Free Consultation
            </button>
            {!user && (
              <button
                type="button"
                onClick={() => {
                  onOpenAuthModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-white border border-[#D5CEC2] text-xs font-semibold text-gray-800 rounded-xl text-center"
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      )}

      {/* Quick Search Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className="bg-[#FAF9F6] rounded-2xl w-full max-w-xl shadow-2xl border border-[#E5DFD4] overflow-hidden">
            <div className="p-4 bg-white border-b border-[#E7E2D8] flex items-center space-x-3">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofas, tables, dining, living room projects, Mumbai..."
                className="w-full bg-transparent text-sm focus:outline-none text-gray-900 placeholder:text-gray-400"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchModalOpen(false);
                  setSearchQuery('');
                }}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-4">
              {searchQuery.trim().length < 2 ? (
                <div className="text-xs text-gray-500 py-4 text-center">
                  Type at least 2 characters to search furniture, styles, and project portfolios
                </div>
              ) : searchResults.length === 0 ? (
                <div className="text-xs text-gray-500 py-6 text-center">
                  No matching furniture or projects found for "{searchQuery}"
                </div>
              ) : (
                <div className="space-y-2">
                  {searchResults.map((item: any) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (item.type === 'product') {
                          onNavigate('product-detail', { id: item.id });
                        } else {
                          onNavigate('project-detail', { id: item.id });
                        }
                        setSearchModalOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center space-x-3 p-2 rounded-xl hover:bg-[#FAF5ED] cursor-pointer transition"
                    >
                      <img src={item.coverImage} alt="" className="w-12 h-12 object-cover rounded-lg shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-[#005B60]">
                          {item.type === 'product' ? item.category : `Project (${item.city})`}
                        </span>
                        <p className="text-xs font-semibold text-gray-900 truncate">
                          {item.name || item.title}
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
