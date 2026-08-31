import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  DraftingCompass, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  Award,
  Clock
} from 'lucide-react';
import { RoomCategory } from '../types';
import { ImageWithFallback } from '../components/common/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenConsultationModal
}) => {
  return (
    <div id="about-page" className="w-full bg-[#FAF9F6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header Hero */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
            Our Story & Craft Ethos
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
            Architecting Modern Living
          </h1>
          <p className="text-sm sm:text-base text-gray-600 font-light mt-3 leading-relaxed">
            ModForma Home was founded on a singular conviction: that contemporary homes deserve thoughtful architecture, intelligent modular storage, and honest materials that outlast fleeting trends.
          </p>
        </div>

        {/* Big Visual Brand Showcase */}
        <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E7E2D8] mb-16 aspect-[16/8] relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80"
            alt="ModForma Design Studio Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 sm:p-12 text-white">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">
                Precision Carpentry & Interior Architecture
              </span>
              <h2 className="text-xl sm:text-3xl font-serif-luxury font-medium mt-1">
                Where Scandinavian Simplicity Meets Italian Craftsmanship
              </h2>
            </div>
          </div>
        </div>

        {/* 3 Ethos Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl border border-[#E7E2D8] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF0E1] text-[#9A7B38] flex items-center justify-center">
              <DraftingCompass className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif-luxury font-bold text-[#0C1A24]">
              Ergonomic Spatial Logic
            </h3>
            <p className="text-xs text-gray-600 font-light leading-relaxed">
              We design every partition, wardrobe cavity, and lighting cove around human movement and natural ventilation, creating spaces that feel open, serene, and intuitive.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#E7E2D8] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#E6F3F4] text-[#005B60] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif-luxury font-bold text-[#0C1A24]">
              Authentic Materiality
            </h3>
            <p className="text-xs text-gray-600 font-light leading-relaxed">
              From zero-emission European plywood to travertine, fluted walnut veneers, and brushed brass hardware, we use only high-grade tactile materials.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#E7E2D8] space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#EFEAE1] text-[#635544] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif-luxury font-bold text-[#0C1A24]">
              10-Year Built Warranty
            </h3>
            <p className="text-xs text-gray-600 font-light leading-relaxed">
              Every custom modular unit manufactured in our robotics-assisted workshop is backed by our comprehensive 10-year structural and joinery guarantee.
            </p>
          </div>
        </div>

        {/* Leadership & Principal Architects */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7E2D8] mb-16">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
              Studio Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#0C1A24] mt-1">
              Principal Architects & Designers
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-light mt-1">
              Our multidisciplinary team brings decades of global residential design experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Aarav Mehta',
                role: 'Principal Interior Architect',
                bio: 'Specializing in contemporary residential penthouses and bespoke Scandinavian millwork.',
                image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
              },
              {
                name: 'Kavya Sengupta',
                role: 'Lead Spatial Designer',
                bio: 'Expertise in modular kitchen ergonomics, acoustic lighting layouts, and Japandi palettes.',
                image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80'
              },
              {
                name: 'Devansh Rathore',
                role: 'Head of Furniture Joinery',
                bio: 'Passionate about structural wood craftsmanship, Italian lacquers, and smart hidden organizers.',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
              }
            ].map((leader, i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 border border-[#E7E2D8]">
                  <img src={leader.image} alt={leader.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-sm font-bold text-[#0C1A24]">{leader.name}</h3>
                <p className="text-xs text-[#005B60] font-medium">{leader.role}</p>
                <p className="text-xs text-gray-500 font-light leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Card */}
        <div className="bg-gradient-to-r from-[#0C1A24] to-[#152B3C] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
              Experience Centers Nationwide
            </span>
            <h3 className="text-2xl font-serif-luxury font-bold">
              Visit our Flagship Studios in Mumbai, Delhi & Bengaluru
            </h3>
            <p className="text-xs text-gray-300 font-light">
              Touch real material finishes, test modular sofas, and meet our architects in person.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 bg-white text-[#0C1A24] hover:bg-gray-100 text-xs font-semibold uppercase tracking-wider rounded-xl transition shadow"
            >
              Locate Studio
            </button>
            <button
              type="button"
              onClick={() => onOpenConsultationModal()}
              className="px-6 py-3.5 bg-[#005B60] text-white hover:bg-[#00484C] text-xs font-semibold uppercase tracking-wider rounded-xl transition shadow"
            >
              Book Design Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
