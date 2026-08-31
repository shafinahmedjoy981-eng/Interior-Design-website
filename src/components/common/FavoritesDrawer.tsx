import React from 'react';
import { X, Heart, Trash2, ArrowRight, ExternalLink } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { ImageWithFallback } from './ImageWithFallback';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToItem: (type: 'project' | 'product' | 'collection', id: string) => void;
  onBookConsultation: () => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateToItem,
  onBookConsultation
}) => {
  const { favoritesList, toggleFavorite } = useData();

  if (!isOpen) return null;

  return (
    <div id="fav-drawer-backdrop" className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          id="fav-drawer-panel"
          className="w-screen max-w-md bg-[#FAF9F6] shadow-2xl flex flex-col border-l border-[#E5DFD4]"
        >
          {/* Drawer Header */}
          <div className="p-6 bg-[#0C1A24] text-white flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
              <h2 className="text-lg font-serif-luxury font-medium">
                Saved Items ({favoritesList.length})
              </h2>
            </div>
            <button
              id="fav-drawer-close"
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {favoritesList.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-14 h-14 rounded-full bg-[#EFEAE1] flex items-center justify-center mx-auto mb-3 text-gray-400">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-semibold text-gray-800">Your wishlist is empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto mt-1">
                  Explore our collections, projects, and signature furniture to save your favorites.
                </p>
              </div>
            ) : (
              favoritesList.map((fav) => (
                <div 
                  key={fav.id}
                  className="flex gap-3.5 p-3.5 bg-white rounded-xl border border-[#E7E2D8] hover:border-[#005B60]/40 transition shadow-sm group"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                    <ImageWithFallback
                      src={fav.itemImage}
                      alt={fav.itemTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[#005B60]">
                        {fav.itemType}
                      </span>
                      <h4 className="text-xs font-semibold text-gray-900 truncate mt-0.5">
                        {fav.itemTitle}
                      </h4>
                      {fav.itemPrice && (
                        <p className="text-xs font-medium text-gray-700 mt-0.5">
                          ₹{fav.itemPrice.toLocaleString('en-IN')}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateToItem(fav.itemType, fav.itemId);
                          onClose();
                        }}
                        className="text-[11px] font-medium text-[#0C1A24] hover:text-[#005B60] flex items-center space-x-1"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleFavorite({
                          itemId: fav.itemId,
                          itemType: fav.itemType,
                          itemTitle: fav.itemTitle,
                          itemImage: fav.itemImage
                        })}
                        className="text-gray-400 hover:text-rose-600 transition p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer CTA */}
          {favoritesList.length > 0 && (
            <div className="p-6 bg-[#F3EFE6] border-t border-[#E5DFD4] space-y-3">
              <button
                id="fav-book-consult-btn"
                type="button"
                onClick={() => {
                  onClose();
                  onBookConsultation();
                }}
                className="w-full py-3 bg-[#0C1A24] hover:bg-[#162C3D] text-white text-xs font-medium uppercase tracking-wider rounded-xl transition shadow text-center"
              >
                Discuss Saved Items with a Designer
              </button>
              <p className="text-[11px] text-center text-gray-500">
                Free estimate and customized room mockups included
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
