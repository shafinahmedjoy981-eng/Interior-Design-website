import React, { useState } from 'react';
import { 
  ArrowRight, 
  Heart, 
  MapPin, 
  Sparkles, 
  SlidersHorizontal, 
  Search,
  Maximize2,
  Calendar,
  Layers
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { RoomCategory } from '../types';

interface ProjectsPageProps {
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
}

const CITIES = ['All Cities', 'Mumbai', 'Bengaluru', 'Delhi', 'Hyderabad'];
const STYLES = ['All Styles', 'Contemporary Luxury', 'Warm Minimalist', 'Timeless Elegance', 'Nordic Sanctuary'];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onOpenConsultationModal
}) => {
  const { projects, toggleFavorite, isFavorite } = useData();
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedStyle, setSelectedStyle] = useState('All Styles');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((p) => {
    const matchesCity = selectedCity === 'All Cities' || p.city.toLowerCase() === selectedCity.toLowerCase();
    const matchesStyle = selectedStyle === 'All Styles' || p.style.toLowerCase() === selectedStyle.toLowerCase();
    const matchesSearch = searchQuery.trim() === '' || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.propertyType.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCity && matchesStyle && matchesSearch;
  });

  return (
    <div id="projects-page" className="w-full bg-[#FAF9F6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
            Portfolio Showcase
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
            Transformed Spaces
          </h1>
          <p className="text-sm text-gray-600 font-light mt-3 leading-relaxed">
            Take a visual tour through our curated residential residences, heritage villas, and luxury penthouses. Every project reflects our commitment to architectural harmony, bespoke carpentry, and timeless materials.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E7E2D8] mb-10 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              <input
                id="projects-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, location or villa..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
              />
            </div>

            {/* City Filter */}
            <div>
              <select
                id="projects-city-filter"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-xs text-gray-800 focus:outline-none focus:border-[#005B60]"
              >
                {CITIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Style Filter */}
            <div>
              <select
                id="projects-style-filter"
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-xs text-gray-800 focus:outline-none focus:border-[#005B60]"
              >
                {STYLES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#E7E2D8]">
            <p className="text-sm font-semibold text-gray-800">No projects match the selected criteria</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCity('All Cities');
                setSelectedStyle('All Styles');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-[#005B60] font-semibold hover:underline"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const isFav = isFavorite(project.id);
              return (
                <div
                  key={project.id}
                  onClick={() => onNavigate('project-detail', { id: project.id })}
                  className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#E7E2D8] hover:border-[#005B60]/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Style Tag */}
                    <div className="absolute top-3 left-3 bg-[#0C1A24]/90 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                      {project.style}
                    </div>

                    {/* Favorite Button */}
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
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div>
                      <div className="flex items-center text-xs text-[#005B60] font-semibold space-x-1.5 mb-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{project.location}</span>
                      </div>

                      <h3 className="text-xl font-serif-luxury font-bold text-[#0C1A24] group-hover:text-[#005B60] transition">
                        {project.title}
                      </h3>

                      <p className="text-xs text-gray-500 font-light mt-0.5">
                        {project.propertyType} • {project.area}
                      </p>

                      <p className="text-xs text-gray-600 font-light line-clamp-2 leading-relaxed mt-2.5">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFEAE1] flex items-center justify-between text-xs">
                      <span className="text-gray-500 font-medium">
                        Timeline: <strong className="text-gray-900">{project.duration}</strong>
                      </span>

                      <span className="font-semibold text-[#0C1A24] group-hover:text-[#005B60] flex items-center space-x-1">
                        <span>Explore Space</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
  );
};
