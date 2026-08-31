import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Star, 
  Truck, 
  ShieldCheck, 
  Maximize2, 
  Layers, 
  Check, 
  Sparkles, 
  ArrowRight,
  MessageSquare,
  Package,
  Wrench,
  Clock
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { RoomCategory } from '../types';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onNavigate,
  onOpenConsultationModal
}) => {
  const { products, toggleFavorite, isFavorite } = useData();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [orderInquirySent, setOrderInquirySent] = useState(false);

  const product = products.find((p) => p.id === productId) || products[0];

  if (!product) {
    return (
      <div className="py-24 text-center">
        <p className="text-gray-600 mb-4">Product not found</p>
        <button
          onClick={() => onNavigate('products')}
          className="px-6 py-2.5 bg-[#005B60] text-white text-xs font-semibold uppercase tracking-wider rounded-xl"
        >
          Return to Furniture Catalog
        </button>
      </div>
    );
  }

  const allImages = product.images && product.images.length > 0 ? product.images : [product.coverImage];
  const activeImage = allImages[selectedImageIndex] || product.coverImage;
  const isFav = isFavorite(product.id);

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.category === product.category || p.style === product.style))
    .slice(0, 4);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOrderInquiry = () => {
    setOrderInquirySent(true);
    setTimeout(() => setOrderInquirySent(false), 4000);
  };

  return (
    <div id="product-detail-page" className="w-full bg-[#FAF9F6] min-h-screen pb-20">
      {/* Top Nav Breadcrumb */}
      <div className="bg-white border-b border-[#E7E2D8] py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('products', { category: product.category })}
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-[#005B60] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {product.category} Furniture</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-full border border-[#D5CEC2] hover:bg-gray-50 text-gray-700 transition"
              title="Share piece"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite({
                itemId: product.id,
                itemType: 'product',
                itemTitle: product.name,
                itemImage: product.coverImage,
                itemPrice: product.price,
                itemSubtitle: product.category
              })}
              className={`p-2 rounded-full border transition ${
                isFav
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-[#D5CEC2] text-gray-700 hover:bg-gray-50'
              }`}
              title={isFav ? 'Remove from Saved' : 'Save to Favorites'}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-600' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {copied && (
        <div className="bg-emerald-800 text-white text-xs py-2 text-center">
          Product link copied to clipboard!
        </div>
      )}

      {/* Main Product Info Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Gallery Strip & Main Image */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-[#E7E2D8] bg-[#F3EFE7]">
              <ImageWithFallback
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#0C1A24]/90 text-white text-xs font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full">
                {product.style}
              </div>
            </div>

            {/* Thumbnail Carousel */}
            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-24 sm:w-28 aspect-[4/3] rounded-xl overflow-hidden shrink-0 border-2 transition ${
                      selectedImageIndex === idx
                        ? 'border-[#005B60] ring-2 ring-[#005B60]/30'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Specs & Purchase Options */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-[#E7E2D8] shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
                  {product.category} • {product.subcategory}
                </span>
                <div className="flex items-center space-x-1 text-amber-500 text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-gray-400">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#0C1A24] mt-1 mb-3">
                {product.name}
              </h1>

              {/* Price Row */}
              <div className="flex items-baseline space-x-3 pb-4 border-b border-[#EFEAE1]">
                <span className="text-3xl font-bold text-[#0C1A24]">
                  {product.currency || '₹'}{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-gray-400 line-through">
                    {product.currency || '₹'}{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {product.inStock && (
                  <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    In Stock • Ready to Dispatch
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed my-4">
                {product.description}
              </p>

              {/* Color Finish Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="py-3 border-t border-[#EFEAE1]">
                  <p className="text-xs font-semibold text-gray-800 uppercase tracking-wider mb-2">
                    Available Finishes: <span className="text-[#005B60]">{product.colors[selectedColorIdx]?.name}</span>
                  </p>
                  <div className="flex items-center space-x-2.5">
                    {product.colors.map((c, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedColorIdx(i)}
                        className={`w-7 h-7 rounded-full border-2 transition ${
                          selectedColorIdx === i ? 'ring-2 ring-[#005B60] ring-offset-2 scale-110' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Dimensions Box */}
              <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#E7E2D8] mt-4 space-y-2 text-xs">
                <div className="flex items-center space-x-2 font-semibold text-gray-900 uppercase tracking-wider text-[11px]">
                  <Maximize2 className="w-3.5 h-3.5 text-[#005B60]" />
                  <span>Precision Blueprint Dimensions</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-gray-700 pt-1">
                  <div className="bg-white p-2 rounded-lg border border-[#E2DBD0] text-center">
                    <span className="text-[10px] text-gray-400 block">WIDTH</span>
                    <strong className="text-gray-900">{product.dimensions.width}</strong>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-[#E2DBD0] text-center">
                    <span className="text-[10px] text-gray-400 block">DEPTH</span>
                    <strong className="text-gray-900">{product.dimensions.depth}</strong>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-[#E2DBD0] text-center">
                    <span className="text-[10px] text-gray-400 block">HEIGHT</span>
                    <strong className="text-gray-900">{product.dimensions.height}</strong>
                  </div>
                </div>
              </div>

              {/* Lead Time & Guarantees */}
              <div className="grid grid-cols-2 gap-3 mt-4 text-[11px] text-gray-600">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#005B60] shrink-0" />
                  <span>Lead Time: <strong>{product.leadTime}</strong></span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#005B60] shrink-0" />
                  <span>10-Year Joinery Warranty</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-[#E7E2D8]">
              {orderInquirySent ? (
                <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Your sample & order inquiry was sent! Our design concierge will reach out.</span>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    id="product-inquire-order-btn"
                    type="button"
                    onClick={handleOrderInquiry}
                    className="flex-1 py-3.5 px-6 bg-[#005B60] hover:bg-[#00484C] text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition shadow flex items-center justify-center space-x-2"
                  >
                    <Package className="w-4 h-4" />
                    <span>Inquire & Reserve Piece</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenConsultationModal(product.category)}
                    className="py-3.5 px-5 bg-[#0C1A24] hover:bg-[#162C3D] text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition shadow text-center"
                  >
                    Custom Sizing
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Specs & Features Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          {/* Key Architectural Features */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-[#E7E2D8] space-y-6">
            <h2 className="text-xl font-serif-luxury font-bold text-[#0C1A24]">
              Craft & Engineering Details
            </h2>

            {product.features && (
              <div className="space-y-3">
                {product.features.map((feat, i) => (
                  <div key={i} className="flex items-start space-x-3 text-xs sm:text-sm text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-[#E6F3F4] text-[#005B60] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            )}

            {product.careInstructions && product.careInstructions.length > 0 && (
              <div className="pt-6 border-t border-[#EFEAE1]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0C1A24] mb-2.5">
                  Care & Maintenance
                </h3>
                <ul className="space-y-1.5 text-xs text-gray-600 list-disc list-inside font-light">
                  {product.careInstructions.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Materials & Joinery Guarantee */}
          <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-[#E7E2D8] space-y-6">
            <h2 className="text-xl font-serif-luxury font-bold text-[#0C1A24]">
              Materials & Hardware
            </h2>

            {product.materials && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Engineered Composition
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.materials.map((m, i) => (
                    <span key={i} className="text-xs bg-[#FAF9F6] border border-[#E2DBD0] px-3 py-1.5 rounded-lg text-gray-800 font-medium">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 bg-[#FAF5ED] border border-[#EAE0D0] rounded-xl text-xs space-y-1.5">
              <span className="font-bold text-[#8C6D23] uppercase text-[10px]">ModForma White Glove Delivery</span>
              <p className="text-gray-700 font-light leading-relaxed">
                Includes insured doorstep transport, room of choice placement, assembly by master carpenters, and packaging removal.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
                  Complementary Elements
                </span>
                <h2 className="text-2xl font-serif-luxury font-bold text-[#0C1A24] mt-0.5">
                  Pairs Well In This Room
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('products', { category: product.category })}
                className="text-xs font-semibold uppercase tracking-wider text-[#005B60] hover:underline"
              >
                View More {product.category} →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map(p => (
                <div
                  key={p.id}
                  onClick={() => onNavigate('product-detail', { id: p.id })}
                  className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#E7E2D8] hover:border-[#005B60]/40 hover:shadow-lg transition flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F3EFE7] relative">
                    <ImageWithFallback src={p.coverImage} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] uppercase font-semibold text-gray-400">{p.subcategory}</span>
                    <h3 className="text-xs font-semibold text-gray-900 group-hover:text-[#005B60] truncate">{p.name}</h3>
                    <p className="text-xs font-bold text-gray-900 mt-1">₹{p.price.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
