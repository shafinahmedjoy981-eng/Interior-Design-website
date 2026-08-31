import React, { useState } from 'react';
import { ArrowRight, Sparkles, Filter, Check, Layers, Heart } from 'lucide-react';
import { useData } from '../context/DataContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { RoomCategory, FurnitureProduct } from '../types';

interface CollectionsPageProps {
  initialCategory?: string;
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
  onQuickViewProduct: (product: FurnitureProduct) => void;
}

const ROOM_CATEGORIES: (RoomCategory | 'All Rooms')[] = [
  'All Rooms',
  'Living Room',
  'Bedroom',
  'Dining Room',
  'Home Office',
  'Storage Solutions'
];

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  initialCategory = 'All Rooms',
  onNavigate,
  onOpenConsultationModal,
  onQuickViewProduct
}) => {
  const { collections, products } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  const filteredCollections = selectedCategory === 'All Rooms'
    ? collections
    : collections.filter(c => c.category === selectedCategory);

  return (
    <div id="collections-page" className="w-full bg-[#FAF9F6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
            Curated Spaces & Rooms
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
            Design Collections
          </h1>
          <p className="text-sm text-gray-600 font-light mt-3 leading-relaxed">
            Explore curated room architectures designed by our principal interior architects. Each collection harmonizes space ergonomics, premium materials, and bespoke modular furniture.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#E7E2D8]">
          {ROOM_CATEGORIES.map((cat) => (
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

        {/* Collections Detailed Cards */}
        <div className="space-y-16">
          {filteredCollections.map((col, idx) => {
            const matchingProducts = products.filter(p => p.category === col.category).slice(0, 3);
            return (
              <div 
                key={col.id}
                className="bg-white rounded-2xl border border-[#E7E2D8] overflow-hidden shadow-sm hover:shadow-md transition duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Collection Cover */}
                  <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto relative overflow-hidden bg-gray-100 min-h-[340px]">
                    <ImageWithFallback
                      src={col.coverImage}
                      alt={col.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-[#0C1A24]/90 text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                      {col.style}
                    </div>
                  </div>

                  {/* Right Description & Matching Products */}
                  <div className="lg:col-span-5 p-8 flex flex-col justify-between space-y-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#005B60]">
                        {col.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#0C1A24] mt-1">
                        {col.title} Collection
                      </h2>
                      <p className="text-xs text-gray-500 font-medium italic mt-0.5">
                        {col.subtitle}
                      </p>
                      
                      <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed mt-4">
                        {col.description}
                      </p>

                      {col.curatedBy && (
                        <div className="mt-4 pt-3 border-t border-[#EFEAE1] text-xs text-gray-500 flex items-center space-x-2">
                          <span className="font-semibold text-gray-800">Curated by:</span>
                          <span>{col.curatedBy}</span>
                        </div>
                      )}
                    </div>

                    {/* Matching Furniture Mini Thumbnails */}
                    {matchingProducts.length > 0 && (
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2.5">
                          Signature Pieces in this Collection
                        </p>
                        <div className="grid grid-cols-3 gap-2.5">
                          {matchingProducts.map(prod => (
                            <div
                              key={prod.id}
                              onClick={() => onQuickViewProduct(prod)}
                              className="group/p cursor-pointer bg-[#FAF9F6] p-2 rounded-xl border border-[#E7E2D8] hover:border-[#005B60] transition"
                            >
                              <img src={prod.coverImage} alt="" className="w-full aspect-square object-cover rounded-lg mb-1.5" />
                              <p className="text-[10px] font-semibold text-gray-900 truncate group-hover/p:text-[#005B60]">
                                {prod.name}
                              </p>
                              <p className="text-[10px] text-gray-500">
                                ₹{prod.price.toLocaleString('en-IN')}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="pt-4 border-t border-[#E7E2D8] flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('products', { category: col.category })}
                        className="px-5 py-2.5 bg-[#0C1A24] hover:bg-[#162C3D] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition shadow"
                      >
                        Shop {col.title} Furniture
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenConsultationModal(col.category)}
                        className="px-5 py-2.5 bg-[#005B60]/10 hover:bg-[#005B60]/20 text-[#005B60] text-xs font-semibold uppercase tracking-wider rounded-xl transition"
                      >
                        Design This Room
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
