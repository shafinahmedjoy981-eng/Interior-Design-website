import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  Heart, 
  Eye, 
  ArrowUpDown, 
  Sparkles, 
  Check, 
  X,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { FurnitureProduct, RoomCategory, DesignStyle } from '../types';

interface ProductsPageProps {
  initialCategory?: string;
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onQuickViewProduct: (product: FurnitureProduct) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
}

const CATEGORIES: (RoomCategory | 'All Categories')[] = [
  'All Categories',
  'Living Room',
  'Bedroom',
  'Dining Room',
  'Home Office',
  'Storage Solutions'
];

const STYLES: (DesignStyle | 'All Styles')[] = [
  'All Styles',
  'Contemporary Luxury',
  'Warm Minimalist',
  'Japandi',
  'Mid-Century Modern',
  'Nordic Sanctuary',
  'Timeless Elegance'
];

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategory = 'All Categories',
  onNavigate,
  onQuickViewProduct,
  onOpenConsultationModal
}) => {
  const { products, toggleFavorite, isFavorite } = useData();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedStyle, setSelectedStyle] = useState<string>('All Styles');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [maxPrice, setMaxPrice] = useState<number>(300000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCat = selectedCategory === 'All Categories' || item.category === selectedCategory;
      const matchStyle = selectedStyle === 'All Styles' || item.style === selectedStyle;
      const matchStock = !inStockOnly || item.inStock;
      const matchPrice = item.price <= maxPrice;
      const matchQuery = searchQuery.trim() === '' || 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCat && matchStyle && matchStock && matchPrice && matchQuery;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, selectedCategory, selectedStyle, inStockOnly, maxPrice, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('All Categories');
    setSelectedStyle('All Styles');
    setSearchQuery('');
    setInStockOnly(false);
    setMaxPrice(300000);
    setSortBy('featured');
  };

  return (
    <div id="products-page" className="w-full bg-[#FAF9F6] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
            Artisan Catalog
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
            Contemporary Furniture
          </h1>
          <p className="text-sm text-gray-600 font-light mt-2.5 leading-relaxed">
            Engineered with solid seasoned hardwoods, performance textiles, and custom Italian hardware. Every piece is built to order with optional tailor-made dimensions.
          </p>
        </div>

        {/* Category Pill Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-[#E7E2D8]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-[#005B60] text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-[#D5CEC2] hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Top Control Bar (Search, Sort, Mobile Filter Toggle) */}
        <div className="bg-white p-4 rounded-2xl border border-[#E7E2D8] mb-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              id="products-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, table, sofa, wood..."
              className="w-full pl-10 pr-4 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
            <span className="text-xs text-gray-500 font-medium">
              Showing <strong>{filteredProducts.length}</strong> items
            </span>

            {/* Sort select */}
            <div className="flex items-center space-x-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
              <select
                id="products-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl px-3 py-2 text-xs font-medium text-gray-800 focus:outline-none focus:border-[#005B60]"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {/* Mobile Filter Button */}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden p-2 rounded-xl border border-[#E7E2D8] bg-[#FAF9F6] text-gray-700"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Products Layout with Sidebar Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Desktop Filters Sidebar */}
          <div className={`lg:col-span-3 ${mobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-2xl border border-[#E7E2D8] space-y-6 shadow-sm sticky top-24">
              <div className="flex items-center justify-between pb-4 border-b border-[#E7E2D8]">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#0C1A24] flex items-center space-x-2">
                  <Filter className="w-3.5 h-3.5 text-[#005B60]" />
                  <span>Filter Products</span>
                </h3>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-[11px] text-[#005B60] font-semibold hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Design Style Filter */}
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-2 uppercase tracking-wider">
                  Design Style
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl px-3 py-2 text-xs text-gray-800 focus:outline-none focus:border-[#005B60]"
                >
                  {STYLES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Price Range Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-2">
                  <span className="text-gray-800 uppercase tracking-wider">Max Price</span>
                  <span className="text-[#005B60]">₹{maxPrice.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="300000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#005B60]"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>₹20,000</span>
                  <span>₹3,00,000</span>
                </div>
              </div>

              {/* In Stock Filter */}
              <div className="pt-2">
                <label className="flex items-center space-x-2.5 cursor-pointer text-xs text-gray-700 font-medium">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-[#005B60] focus:ring-[#005B60] accent-[#005B60]"
                  />
                  <span>In Stock Only (Ready to Dispatch)</span>
                </label>
              </div>

              {/* Consultation Teaser Card */}
              <div className="pt-6 border-t border-[#E7E2D8] bg-[#FAF5ED] p-4 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-[#8C6D23]">Bespoke Sizing</span>
                <p className="text-xs font-semibold text-gray-900 mt-1">Need a custom dimension or finish?</p>
                <p className="text-[11px] text-gray-600 mt-1 font-light">Our joinery workshop crafts custom units to fit your floor plan.</p>
                <button
                  type="button"
                  onClick={() => onOpenConsultationModal()}
                  className="mt-3 text-xs font-semibold text-[#005B60] hover:underline flex items-center space-x-1"
                >
                  <span>Request Custom Piece</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Product Cards Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E7E2D8] p-12 text-center">
                <p className="text-base font-serif-luxury font-medium text-gray-800 mb-2">
                  No furniture pieces found matching your criteria
                </p>
                <p className="text-xs text-gray-500 font-light mb-6">
                  Try adjusting your price filter, search term, or clearing the selected categories.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-[#005B60] text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isFav = isFavorite(product.id);
                  return (
                    <div
                      key={product.id}
                      onClick={() => onNavigate('product-detail', { id: product.id })}
                      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#E7E2D8] hover:border-[#005B60]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Image & Quick Actions */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EFE7]">
                        <ImageWithFallback
                          src={product.coverImage}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />

                        {/* Style Badge */}
                        <div className="absolute top-3 left-3 bg-[#0C1A24]/90 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                          {product.category}
                        </div>

                        {/* Quick View Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickViewProduct(product);
                          }}
                          className="absolute bottom-3 left-3 right-3 py-2 bg-white/95 backdrop-blur-sm text-[#0C1A24] text-xs font-semibold uppercase tracking-wider rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-1.5 hover:bg-white"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Quick View</span>
                        </button>

                        {/* Wishlist Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite({
                              itemId: product.id,
                              itemType: 'product',
                              itemTitle: product.name,
                              itemImage: product.coverImage,
                              itemPrice: product.price,
                              itemSubtitle: product.category
                            });
                          }}
                          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition ${
                            isFav
                              ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                              : 'bg-white/85 text-gray-700 hover:bg-white hover:text-rose-600'
                          }`}
                          title={isFav ? 'Remove from Saved' : 'Save to Favorites'}
                        >
                          <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-600' : ''}`} />
                        </button>
                      </div>

                      {/* Content Info */}
                      <div className="p-5 flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
                            <span className="font-semibold uppercase tracking-wider">{product.subcategory}</span>
                            <span className="text-amber-600 font-medium">★ {product.rating}</span>
                          </div>

                          <h3 className="text-sm font-semibold text-[#0C1A24] group-hover:text-[#005B60] transition truncate">
                            {product.name}
                          </h3>

                          <p className="text-xs text-gray-500 font-light line-clamp-2 mt-1 leading-relaxed">
                            {product.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#EFEAE1] flex items-baseline justify-between">
                          <div>
                            <span className="text-base font-bold text-[#0C1A24]">
                              {product.currency || '₹'}{product.price.toLocaleString('en-IN')}
                            </span>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <span className="text-xs text-gray-400 line-through ml-2">
                                {product.currency || '₹'}{product.originalPrice.toLocaleString('en-IN')}
                              </span>
                            )}
                          </div>

                          <span className="text-[11px] font-semibold text-[#005B60] group-hover:translate-x-0.5 transition-transform flex items-center space-x-1">
                            <span>Details</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
