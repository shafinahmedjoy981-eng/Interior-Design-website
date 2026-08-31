import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  Check, 
  Star, 
  Truck, 
  ShieldCheck, 
  Maximize2, 
  Layers, 
  ArrowRight 
} from 'lucide-react';
import { FurnitureProduct } from '../../types';
import { useData } from '../../context/DataContext';
import { ImageWithFallback } from './ImageWithFallback';

interface QuickViewModalProps {
  product: FurnitureProduct | null;
  onClose: () => void;
  onViewDetails: (productId: string) => void;
  onBookConsultation: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onViewDetails,
  onBookConsultation
}) => {
  const { toggleFavorite, isFavorite } = useData();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>('');

  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.coverImage];
  const activeImage = images[selectedImageIndex] || product.coverImage;
  const isFav = isFavorite(product.id);

  return (
    <div id="quickview-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm overflow-y-auto">
      <div 
        id="quickview-container"
        className="relative w-full max-w-4xl bg-[#FAF9F6] rounded-2xl shadow-2xl border border-[#E7E2D8] overflow-hidden my-8"
      >
        <button
          id="quickview-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-gray-700 shadow transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Gallery Left */}
          <div className="p-6 bg-[#F3EFE7] flex flex-col justify-between">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-inner border border-[#E2DBD0]">
              <ImageWithFallback
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#0C1A24]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                {product.category}
              </span>
            </div>

            {images.length > 1 && (
              <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition ${
                      selectedImageIndex === idx ? 'border-[#005B60] ring-1 ring-[#005B60]' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Right */}
          <div className="p-8 flex flex-col justify-between max-h-[80vh] overflow-y-auto">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
                  {product.style}
                </span>
                <div className="flex items-center space-x-1 text-amber-500 text-xs font-medium">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                  <span className="text-gray-400">({product.reviewsCount})</span>
                </div>
              </div>

              <h2 className="text-2xl font-serif-luxury font-medium text-[#1E252B] mt-1 mb-2">
                {product.name}
              </h2>

              <div className="flex items-baseline space-x-3 mb-4">
                <span className="text-2xl font-bold text-[#0C1A24]">
                  {product.currency || '₹'}{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-gray-400 line-through">
                    {product.currency || '₹'}{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {product.inStock && (
                  <span className="text-[11px] font-medium text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    In Stock
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Dimensions */}
              <div className="bg-white p-3.5 rounded-xl border border-[#E7E2D8] mb-4 text-xs">
                <p className="font-semibold text-gray-900 uppercase tracking-wider text-[10px] mb-1.5 flex items-center">
                  <Maximize2 className="w-3 h-3 mr-1 text-[#005B60]" />
                  Dimensions
                </p>
                <div className="grid grid-cols-3 gap-2 text-gray-700">
                  <div>W: <span className="font-medium text-gray-900">{product.dimensions.width}</span></div>
                  <div>D: <span className="font-medium text-gray-900">{product.dimensions.depth}</span></div>
                  <div>H: <span className="font-medium text-gray-900">{product.dimensions.height}</span></div>
                </div>
              </div>

              {/* Materials */}
              {product.materials && product.materials.length > 0 && (
                <div className="mb-4">
                  <p className="font-semibold text-gray-900 uppercase tracking-wider text-[10px] mb-1.5 flex items-center">
                    <Layers className="w-3 h-3 mr-1 text-[#005B60]" />
                    Materials & Finishes
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {product.materials.map((m, i) => (
                      <span key={i} className="text-[11px] bg-white border border-[#DCD5C9] px-2 py-0.5 rounded-md text-gray-700">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-4 border-t border-[#E7E2D8]">
              <div className="flex gap-2.5">
                <button
                  id="quickview-fav-btn"
                  type="button"
                  onClick={() => toggleFavorite({
                    itemId: product.id,
                    itemType: 'product',
                    itemTitle: product.name,
                    itemImage: product.coverImage,
                    itemPrice: product.price,
                    itemSubtitle: product.category
                  })}
                  className={`p-3 rounded-xl border flex items-center justify-center transition ${
                    isFav
                      ? 'bg-rose-50 border-rose-200 text-rose-600'
                      : 'bg-white border-[#D5CEC2] text-gray-700 hover:bg-gray-50'
                  }`}
                  title={isFav ? 'Remove from Saved' : 'Save to Favorites'}
                >
                  <Heart className={`w-5 h-5 ${isFav ? 'fill-rose-600' : ''}`} />
                </button>

                <button
                  id="quickview-view-full-btn"
                  type="button"
                  onClick={() => {
                    onViewDetails(product.id);
                    onClose();
                  }}
                  className="flex-1 py-3 px-4 bg-[#0C1A24] hover:bg-[#162C3D] text-white text-xs font-medium uppercase tracking-wider rounded-xl transition flex items-center justify-center space-x-1.5 shadow"
                >
                  <span>View Full Product Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                id="quickview-consult-btn"
                type="button"
                onClick={() => {
                  onClose();
                  onBookConsultation();
                }}
                className="w-full py-2.5 text-xs font-semibold text-[#005B60] bg-[#005B60]/10 hover:bg-[#005B60]/20 rounded-xl transition text-center"
              >
                Inquire & Customize with an Interior Designer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
