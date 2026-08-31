import React, { useState } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  Heart, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Maximize2, 
  Eye, 
  Compass, 
  Layers, 
  ShieldCheck, 
  Truck, 
  DraftingCompass, 
  CalendarClock, 
  Wrench, 
  Check, 
  Quote, 
  Star 
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { FurnitureProduct, Project, RoomCategory } from '../types';
import { TESTIMONIALS } from '../data/initialData';

interface HomePageProps {
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
  onQuickViewProduct: (product: FurnitureProduct) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenConsultationModal,
  onQuickViewProduct
}) => {
  const { collections, projects, products, toggleFavorite, isFavorite } = useData();
  const { isDesignerOrAdmin } = useAuth();

  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [projectSlideIdx, setProjectSlideIdx] = useState(0);

  const featuredProducts = products.slice(0, 5);
  const featuredProjects = projects.slice(0, 4);

  const handleNextProject = () => {
    setProjectSlideIdx((prev) => (prev + 1) % featuredProjects.length);
  };

  const handlePrevProject = () => {
    setProjectSlideIdx((prev) => (prev === 0 ? featuredProjects.length - 1 : prev - 1));
  };

  return (
    <div id="home-page-container" className="w-full">
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="relative bg-[#FAF9F6] border-b border-[#E7E2D8] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#FAF0E1] border border-[#E8DCB8] text-[#8C6D23] px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Architectural Interior Studio</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-serif-luxury font-bold text-[#0C1A24] leading-[1.12] tracking-tight">
              SMART SPACES.<br />
              <span className="text-[#005B60]">STYLISH LIVING.</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed max-w-md">
              Contemporary furniture and intelligent interiors crafted for the way you live today. Turnkey execution from 3D blueprints to handover.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                id="hero-explore-collections-btn"
                type="button"
                onClick={() => onNavigate('collections')}
                className="px-7 py-3.5 bg-[#005B60] hover:bg-[#00484C] text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition shadow-md hover:shadow-lg flex items-center space-x-2"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-book-consult-btn"
                type="button"
                onClick={() => onOpenConsultationModal()}
                className="px-6 py-3.5 bg-white hover:bg-gray-50 text-[#0C1A24] border border-[#D5CEC2] text-xs font-semibold uppercase tracking-widest rounded-xl transition shadow-sm"
              >
                Book Free Consultation
              </button>
            </div>

            {/* Key Value Props Icons */}
            <div className="pt-6 border-t border-[#E7E2D8] grid grid-cols-3 gap-4 text-gray-700">
              <div className="space-y-1">
                <div className="w-8 h-8 rounded-lg bg-[#FAF0E1] text-[#9A7B38] flex items-center justify-center">
                  <DraftingCompass className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-gray-900 leading-tight">Contemporary Designs</p>
                <p className="text-[10px] text-gray-500">Tailored aesthetics</p>
              </div>

              <div className="space-y-1">
                <div className="w-8 h-8 rounded-lg bg-[#E6F3F4] text-[#005B60] flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-gray-900 leading-tight">Smart Space Solutions</p>
                <p className="text-[10px] text-gray-500">Maximized utility</p>
              </div>

              <div className="space-y-1">
                <div className="w-8 h-8 rounded-lg bg-[#EFEAE1] text-[#635544] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-gray-900 leading-tight">Premium Materials</p>
                <p className="text-[10px] text-gray-500">10-year warranty</p>
              </div>
            </div>
          </div>

          {/* Hero Right Image Display */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[16/11] border border-[#E5DFD4]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80"
                alt="ModForma Signature Living Room Interior"
                className="w-full h-full object-cover"
              />
              
              {/* Overlay Badge in hero image */}
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-xl border border-white/40 max-w-xs hidden sm:block">
                <p className="text-[10px] uppercase font-bold tracking-wider text-[#005B60]">
                  Signature Living Room Suite
                </p>
                <p className="text-xs font-semibold text-gray-900 mt-0.5">
                  Urban Serenity Residence, Mumbai
                </p>
                <p className="text-[11px] text-gray-500 mt-1">
                  Custom modular sofa, fluted walnut paneling & Italian Statuario marble.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE OUR COLLECTIONS */}
      <section id="collections-section" className="py-16 sm:py-20 bg-white border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
                Explore Our
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
                COLLECTIONS
              </h2>
            </div>

            <button
              id="view-all-collections-link"
              type="button"
              onClick={() => onNavigate('collections')}
              className="text-xs font-semibold uppercase tracking-widest text-[#0C1A24] hover:text-[#005B60] flex items-center space-x-1.5 transition group"
            >
              <span>View All Collections</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Collections 5-Column / Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {collections.map((col) => (
              <div
                key={col.id}
                onClick={() => onNavigate('collections', { category: col.category })}
                className="group cursor-pointer bg-[#FAF9F6] rounded-xl overflow-hidden border border-[#E7E2D8] hover:border-[#005B60]/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <ImageWithFallback
                    src={col.coverImage}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0C1A24] group-hover:text-[#005B60] transition">
                      {col.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 font-light">
                      {col.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#EAE5DC] flex items-center justify-between text-[#0C1A24] group-hover:text-[#005B60]">
                    <span className="text-[11px] font-medium">Explore Room</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SPACES WE'VE TRANSFORMED (PROJECTS SHOWCASE) */}
      <section id="projects-section" className="py-16 sm:py-20 bg-[#0C1A24] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
                Spaces We've
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-white mt-1 tracking-tight">
                TRANSFORMED
              </h2>
              <p className="text-xs text-gray-400 font-light mt-1 max-w-sm">
                Real homes. Real stories. Thoughtfully designed and executed by ModForma Home.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                id="view-all-projects-btn"
                type="button"
                onClick={() => onNavigate('projects')}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition border border-white/15"
              >
                View All Projects
              </button>

              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={handlePrevProject}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition"
                  title="Previous"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextProject}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition"
                  title="Next"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Projects 3-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.slice(0, 3).map((project) => {
              const isFav = isFavorite(project.id);
              return (
                <div
                  key={project.id}
                  onClick={() => onNavigate('project-detail', { id: project.id })}
                  className="group cursor-pointer rounded-xl overflow-hidden bg-[#142330] border border-white/10 hover:border-[#C5A059]/60 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ImageWithFallback
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite({
                          itemId: project.id,
                          itemType: 'project',
                          itemTitle: project.title,
                          itemImage: project.coverImage,
                          itemSubtitle: `${project.propertyType}, ${project.city}`
                        });
                      }}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition ${
                        isFav
                          ? 'bg-rose-500 text-white'
                          : 'bg-black/40 text-white hover:bg-black/70'
                      }`}
                      title={isFav ? 'Remove from Saved' : 'Save Project'}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">
                        {project.style}
                      </span>
                      <h3 className="text-lg font-serif-luxury font-medium text-white group-hover:text-[#C5A059] transition">
                        {project.title}
                      </h3>
                      <p className="text-xs text-gray-300 font-light mt-0.5">
                        {project.propertyType}, {project.city}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 flex items-center justify-between text-xs text-gray-400 border-t border-white/5">
                    <span>{project.area} • {project.duration}</span>
                    <span className="text-white group-hover:text-[#C5A059] font-medium flex items-center space-x-1">
                      <span>View Tour</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section id="featured-products-section" className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
                Curated Craftsmanship
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
                FEATURED PRODUCTS
              </h2>
            </div>

            <button
              id="view-all-products-link"
              type="button"
              onClick={() => onNavigate('products')}
              className="text-xs font-semibold uppercase tracking-widest text-[#0C1A24] hover:text-[#005B60] flex items-center space-x-1.5 transition group"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Products 5-Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {featuredProducts.map((product) => {
              const isFav = isFavorite(product.id);
              return (
                <div
                  key={product.id}
                  onClick={() => onNavigate('product-detail', { id: product.id })}
                  className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#E7E2D8] hover:border-[#005B60]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EFE7]">
                    <ImageWithFallback
                      src={product.coverImage}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Quick View Button on Hover */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickViewProduct(product);
                      }}
                      className="absolute bottom-2.5 left-2.5 right-2.5 py-1.5 bg-white/90 backdrop-blur-sm text-gray-800 text-[11px] font-semibold uppercase tracking-wider rounded-lg shadow opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-1 hover:bg-white"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>

                    {/* Favorite heart button */}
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
                      className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-sm transition ${
                        isFav
                          ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200'
                          : 'bg-white/80 text-gray-600 hover:bg-white hover:text-rose-600'
                      }`}
                      title={isFav ? 'Remove from Saved' : 'Save to Favorites'}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-600' : ''}`} />
                    </button>
                  </div>

                  <div className="p-3.5 flex flex-col justify-between flex-1">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-400">
                        {product.category}
                      </span>
                      <h3 className="text-xs font-semibold text-[#0C1A24] group-hover:text-[#005B60] transition truncate mt-0.5">
                        {product.name}
                      </h3>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-[#EFEAE1] flex items-baseline justify-between">
                      <span className="text-sm font-bold text-[#0C1A24]">
                        {product.currency || '₹'}{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-[11px] text-gray-400 line-through">
                          {product.currency || '₹'}{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY MODFORMA HOME & LET'S DESIGN YOUR DREAM SPACE BANNER */}
      <section id="why-modforma-section" className="py-16 bg-[#0C1A24] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Value Pillars */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
                  Why ModForma Home?
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-white mt-1">
                  Excellence at Every Stage of Interior Transformation
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#C5A059] flex items-center justify-center shrink-0 border border-white/10">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Smart & Space-Saving</h3>
                    <p className="text-xs text-gray-400 mt-1 font-light">Custom modular joinery that utilizes every vertical inch.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#C5A059] flex items-center justify-center shrink-0 border border-white/10">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Premium Materials & Finishes</h3>
                    <p className="text-xs text-gray-400 mt-1 font-light">Anti-scratch polymers, European marine ply & natural stone.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#C5A059] flex items-center justify-center shrink-0 border border-white/10">
                    <DraftingCompass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Custom Design Expertise</h3>
                    <p className="text-xs text-gray-400 mt-1 font-light">Senior architects dedicated to your spatial lifestyle goals.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#C5A059] flex items-center justify-center shrink-0 border border-white/10">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">On-Time Delivery & Setup</h3>
                    <p className="text-xs text-gray-400 mt-1 font-light">45-day guaranteed completion milestone policy.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Booking Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#005B60] to-[#0A3D40] rounded-2xl p-8 text-white shadow-2xl border border-teal-600/30 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-white/15 px-3 py-1 rounded-full inline-block">
                  Complimentary 1-on-1 Session
                </span>
                <h3 className="text-2xl font-serif-luxury font-bold leading-snug">
                  LET'S DESIGN YOUR DREAM SPACE
                </h3>
                <p className="text-xs text-teal-100 font-light leading-relaxed">
                  Book a free design consultation with our lead interior architects. Receive customized 3D floor plan layouts and instant budget estimates.
                </p>

                <div className="pt-2">
                  <button
                    id="cta-book-consultation-btn"
                    type="button"
                    onClick={() => onOpenConsultationModal()}
                    className="w-full py-3.5 px-6 bg-white hover:bg-gray-100 text-[#005B60] font-semibold text-xs uppercase tracking-widest rounded-xl transition shadow-lg flex items-center justify-center space-x-2"
                  >
                    <span>Book Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR DESIGN PROCESS */}
      <section id="process-section" className="py-16 sm:py-20 bg-white border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
              Seamless Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
              OUR DESIGN PROCESS
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-light mt-2">
              From our first conversation to final handover, we make architectural transformations stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {[
              {
                num: '01',
                title: 'Discover',
                desc: 'We understand your lifestyle, aesthetic goals & space requirements.'
              },
              {
                num: '02',
                title: 'Design',
                desc: 'Our experts create bespoke 3D renders, moodboards & layout plans.'
              },
              {
                num: '03',
                title: 'Plan',
                desc: 'Detailed material selection, quotation lock & project timeline.'
              },
              {
                num: '04',
                title: 'Execute',
                desc: 'Precision manufacturing, civil prep & strict quality audit.'
              },
              {
                num: '05',
                title: 'Deliver',
                desc: 'On-time delivery, white-glove installation & final reveal.'
              }
            ].map((step, idx) => (
              <div 
                key={step.num}
                className="bg-[#FAF9F6] p-5 rounded-2xl border border-[#E7E2D8] hover:border-[#005B60]/40 transition group flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-serif-luxury font-bold text-[#C5A059] group-hover:text-[#005B60] transition">
                    {step.num}
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0C1A24] mt-2 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="w-full h-1 bg-[#E8E3D9] group-hover:bg-[#005B60] transition-colors rounded-full mt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LOVED BY OUR CLIENTS (TESTIMONIALS) */}
      <section id="testimonials-section" className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
              Client Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
              LOVED BY OUR CLIENTS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl border border-[#E7E2D8] shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex text-[#C5A059] space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059]" />
                    ))}
                  </div>

                  <Quote className="w-6 h-6 text-[#005B60]/30" />

                  <p className="text-xs text-gray-700 leading-relaxed font-light italic">
                    "{item.quote}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 mt-4 border-t border-[#EFEAE1]">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#D5CEC2]"
                  />
                  <div>
                    <h3 className="text-xs font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-[10px] text-gray-500">{item.project} • {item.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Free Consultation Tab on right side (matches reference layout) */}
      <button
        id="floating-consultation-tab"
        type="button"
        onClick={() => onOpenConsultationModal()}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-30 bg-[#005B60] hover:bg-[#00484C] text-white py-3 px-2 rounded-l-xl shadow-2xl font-semibold text-[10px] uppercase tracking-widest [writing-mode:vertical-rl] transition flex items-center justify-center space-y-1 hidden md:flex"
      >
        <span>BOOK FREE CONSULTATION</span>
      </button>
    </div>
  );
};
