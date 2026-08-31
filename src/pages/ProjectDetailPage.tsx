import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Heart, 
  MapPin, 
  Calendar, 
  Layers, 
  Maximize2, 
  Check, 
  Share2, 
  Sparkles, 
  ChevronRight, 
  Quote, 
  ShieldCheck, 
  ArrowRight,
  Eye
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { RoomCategory } from '../types';

interface ProjectDetailPageProps {
  projectId: string;
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  projectId,
  onNavigate,
  onOpenConsultationModal
}) => {
  const { projects, toggleFavorite, isFavorite, products } = useData();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const project = projects.find((p) => p.id === projectId) || projects[0];

  if (!project) {
    return (
      <div className="py-24 text-center">
        <p className="text-gray-600 mb-4">Project not found</p>
        <button
          onClick={() => onNavigate('projects')}
          className="px-6 py-2.5 bg-[#005B60] text-white text-xs font-semibold uppercase tracking-wider rounded-xl"
        >
          Return to Projects
        </button>
      </div>
    );
  }

  const allImages = project.images && project.images.length > 0 ? project.images : [project.coverImage];
  const activeImage = allImages[selectedImageIndex] || project.coverImage;
  const isFav = isFavorite(project.id);

  // Suggest relevant furniture items matching the room/style
  const relatedProducts = products.filter(p => p.category === project.category || p.style === project.style).slice(0, 4);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div id="project-detail-page" className="w-full bg-[#FAF9F6] min-h-screen pb-20">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="bg-white border-b border-[#E7E2D8] py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-[#005B60] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-full border border-[#D5CEC2] hover:bg-gray-50 text-gray-700 transition"
              title="Share Project"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite({
                itemId: project.id,
                itemType: 'project',
                itemTitle: project.title,
                itemImage: project.coverImage,
                itemSubtitle: `${project.propertyType}, ${project.city}`
              })}
              className={`p-2 rounded-full border transition ${
                isFav
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-[#D5CEC2] text-gray-700 hover:bg-gray-50'
              }`}
              title={isFav ? 'Remove from Saved' : 'Save Project'}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-600' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => onOpenConsultationModal(project.category as RoomCategory)}
              className="hidden sm:inline-flex px-4 py-2 bg-[#005B60] hover:bg-[#00484C] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition shadow"
            >
              Book Similar Design
            </button>
          </div>
        </div>
      </div>

      {copiedLink && (
        <div className="bg-emerald-800 text-white text-xs py-2 text-center">
          Project link copied to clipboard!
        </div>
      )}

      {/* Main Project Hero & Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Visual Carousel / Gallery */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-lg border border-[#E7E2D8] bg-gray-100">
              <ImageWithFallback
                src={activeImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#0C1A24]/90 text-white text-xs font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full backdrop-blur-sm">
                {project.style}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-24 sm:w-28 aspect-[16/10] rounded-xl overflow-hidden shrink-0 border-2 transition ${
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

          {/* Project Details Sidebar */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl border border-[#E7E2D8] shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center space-x-1.5 text-xs text-[#005B60] font-semibold mb-1">
                <MapPin className="w-4 h-4" />
                <span>{project.location}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#0C1A24] leading-tight">
                {project.title}
              </h1>

              <p className="text-xs text-gray-500 font-light mt-1">
                {project.subtitle || `${project.propertyType} in ${project.city}`}
              </p>

              {/* Key Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-[#EFEAE1] text-xs">
                <div className="bg-[#FAF9F6] p-3 rounded-xl border border-[#E7E2D8]">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Total Area</span>
                  <p className="font-semibold text-gray-900 mt-0.5">{project.area}</p>
                </div>

                <div className="bg-[#FAF9F6] p-3 rounded-xl border border-[#E7E2D8]">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Property Type</span>
                  <p className="font-semibold text-gray-900 mt-0.5">{project.propertyType}</p>
                </div>

                <div className="bg-[#FAF9F6] p-3 rounded-xl border border-[#E7E2D8]">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Timeline</span>
                  <p className="font-semibold text-gray-900 mt-0.5">{project.duration}</p>
                </div>

                <div className="bg-[#FAF9F6] p-3 rounded-xl border border-[#E7E2D8]">
                  <span className="text-[10px] uppercase font-bold text-gray-400">Budget Range</span>
                  <p className="font-semibold text-gray-900 mt-0.5">{project.budgetRange}</p>
                </div>
              </div>

              {/* Lead Architect Badge */}
              <div className="mt-6 p-4 rounded-xl bg-[#FAF5ED] border border-[#EAE0D0] flex items-center space-x-3">
                {project.designerAvatar ? (
                  <img src={project.designerAvatar} alt="" className="w-11 h-11 rounded-full object-cover border border-[#D5CEC2]" />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#005B60] text-white flex items-center justify-center font-bold text-sm">
                    {project.designerName.charAt(0)}
                  </div>
                )}
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C6D23]">
                    Principal Architect
                  </span>
                  <h3 className="text-xs font-bold text-[#0C1A24]">{project.designerName}</h3>
                  <p className="text-[10px] text-gray-500">ModForma Studio Team</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4 border-t border-[#E7E2D8]">
              <button
                type="button"
                onClick={() => onOpenConsultationModal(project.category as RoomCategory)}
                className="w-full py-3.5 px-6 bg-[#005B60] hover:bg-[#00484C] text-white font-semibold text-xs uppercase tracking-widest rounded-xl transition shadow flex items-center justify-center space-x-2"
              >
                <span>Get a Quote for this Style</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Project Story & Architectural Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          {/* Left Story */}
          <div className="lg:col-span-8 bg-white p-8 rounded-2xl border border-[#E7E2D8] space-y-6">
            <div>
              <h2 className="text-xl font-serif-luxury font-bold text-[#0C1A24] mb-3">
                Architectural Concept & Scope
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-light">
                {project.description}
              </p>
            </div>

            {project.designHighlights && project.designHighlights.length > 0 && (
              <div className="pt-6 border-t border-[#EFEAE1]">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0C1A24] mb-3.5">
                  Design Highlights & Transformations
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.designHighlights.map((hl, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs text-gray-700">
                      <div className="w-5 h-5 rounded-full bg-[#FAF0E1] text-[#9A7B38] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Materials & Finishes Palette */}
          <div className="lg:col-span-4 bg-white p-8 rounded-2xl border border-[#E7E2D8] space-y-6">
            <h2 className="text-xl font-serif-luxury font-bold text-[#0C1A24]">
              Materials & Finishes
            </h2>

            {project.materials && (
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">
                  Master Joinery Palette
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.materials.map((m, i) => (
                    <span key={i} className="text-xs bg-[#FAF9F6] border border-[#E2DBD0] px-3 py-1.5 rounded-lg text-gray-800 font-medium">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.specifications && (
              <div className="pt-4 border-t border-[#EFEAE1] space-y-2.5 text-xs">
                {project.specifications.flooring && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Flooring</span>
                    <span className="font-semibold text-gray-900">{project.specifications.flooring}</span>
                  </div>
                )}
                {project.specifications.lighting && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Lighting Design</span>
                    <span className="font-semibold text-gray-900">{project.specifications.lighting}</span>
                  </div>
                )}
                {project.specifications.millwork && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Cabinetry Hardware</span>
                    <span className="font-semibold text-gray-900">{project.specifications.millwork}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Featured Matching Furniture Pieces */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
                  Get The Look
                </span>
                <h2 className="text-2xl font-serif-luxury font-bold text-[#0C1A24] mt-0.5">
                  Furniture Featured in this Aesthetic
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="text-xs font-semibold uppercase tracking-wider text-[#005B60] hover:underline"
              >
                View Full Catalog →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map(p => (
                <div
                  key={p.id}
                  onClick={() => onNavigate('product-detail', { id: p.id })}
                  className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#E7E2D8] hover:border-[#005B60]/40 hover:shadow-lg transition flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                    <ImageWithFallback src={p.coverImage} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] uppercase font-semibold text-gray-400">{p.category}</span>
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
