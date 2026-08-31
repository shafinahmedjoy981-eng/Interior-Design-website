import React, { useState } from 'react';
import { 
  Sparkles, 
  Check, 
  ArrowRight, 
  DraftingCompass, 
  Layers, 
  ShieldCheck, 
  Truck, 
  CalendarClock, 
  Home, 
  Hammer, 
  Calculator, 
  CheckCircle2 
} from 'lucide-react';
import { RoomCategory } from '../types';
import { ImageWithFallback } from '../components/common/ImageWithFallback';

interface ServicesPageProps {
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenConsultationModal
}) => {
  // Interactive Cost Estimator State
  const [estPropertyType, setEstPropertyType] = useState('3 BHK');
  const [estRooms, setEstRooms] = useState<string[]>(['Living Room', 'Master Bedroom', 'Modular Kitchen']);
  const [estFinishLevel, setEstFinishLevel] = useState<'Standard Luxury' | 'Premium Architectural' | 'Haute Couture'>('Premium Architectural');

  const toggleRoom = (room: string) => {
    if (estRooms.includes(room)) {
      if (estRooms.length > 1) {
        setEstRooms(estRooms.filter(r => r !== room));
      }
    } else {
      setEstRooms([...estRooms, room]);
    }
  };

  // Estimate Calculation
  const baseRatePerRoom = {
    'Standard Luxury': 350000,
    'Premium Architectural': 550000,
    'Haute Couture': 900000
  }[estFinishLevel];

  const estimatedTotal = estRooms.length * baseRatePerRoom;

  return (
    <div id="services-page" className="w-full bg-[#FAF9F6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
            Turnkey Interior Solutions
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
            Design Services & Execution
          </h1>
          <p className="text-sm sm:text-base text-gray-600 font-light mt-3 leading-relaxed">
            From initial 3D visualization and space optimization to factory manufacturing and white-glove site handover. We deliver seamless residential and penthouse transformations.
          </p>
        </div>

        {/* 4 Core Pillars of Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: DraftingCompass,
              title: 'Full-Home Interiors',
              desc: 'Turnkey architectural transformations encompassing civil work, False ceiling, lighting schemes, and bespoke cabinetry.'
            },
            {
              icon: Layers,
              title: 'Modular Kitchens & Wardrobes',
              desc: 'German precision hardware, anti-fingerprint acrylics, and intelligent pull-out organizers designed for life.'
            },
            {
              icon: Sparkles,
              title: '3D Photorealistic Blueprinting',
              desc: 'Inspect your finished residence in high-definition 3D before a single panel is cut or painted.'
            },
            {
              icon: ShieldCheck,
              title: '10-Year Warranty & Care',
              desc: 'Marine-grade plywood, ISO-certified coatings, and dedicated post-handover periodic maintenance.'
            }
          ].map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#E7E2D8] shadow-sm hover:shadow-md hover:border-[#005B60]/40 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#FAF5ED] text-[#8C6D23] group-hover:bg-[#005B60] group-hover:text-white transition-colors flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-[#0C1A24] mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">
                    {srv.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#EFEAE1]">
                  <button
                    type="button"
                    onClick={() => onOpenConsultationModal()}
                    className="text-xs font-semibold text-[#005B60] group-hover:underline flex items-center space-x-1"
                  >
                    <span>Inquire Scope</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* INTERACTIVE INSTANT COST ESTIMATOR */}
        <section id="cost-estimator" className="bg-[#0C1A24] text-white rounded-3xl p-8 sm:p-12 mb-16 shadow-2xl border border-white/10 overflow-hidden relative">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
              Instant Budget Calculator
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif-luxury font-bold text-white mt-1">
              Estimate Your Interior Investment
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 font-light mt-2">
              Select your property setup and desired finish grade to generate an instant baseline estimate.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Controls Left */}
            <div className="lg:col-span-7 space-y-6">
              {/* Property Config */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2.5">
                  1. Property Configuration
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Duplex / Villa'].map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setEstPropertyType(p)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition text-center ${
                        estPropertyType === p
                          ? 'bg-[#005B60] text-white ring-1 ring-teal-400'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rooms Included */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2.5">
                  2. Select Rooms in Scope
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['Living Room', 'Master Bedroom', 'Modular Kitchen', 'Dining Area', 'Guest Bedroom', 'Home Office'].map(r => {
                    const selected = estRooms.includes(r);
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => toggleRoom(r)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium transition text-left flex items-center justify-between ${
                          selected
                            ? 'bg-white/15 text-white border border-[#C5A059]'
                            : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <span className="truncate">{r}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0 ml-1" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Finish Level */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2.5">
                  3. Material & Joinery Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(['Standard Luxury', 'Premium Architectural', 'Haute Couture'] as const).map(tier => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setEstFinishLevel(tier)}
                      className={`p-3 rounded-xl text-left transition border ${
                        estFinishLevel === tier
                          ? 'bg-[#005B60] border-teal-400 text-white'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      <p className="text-xs font-bold">{tier}</p>
                      <p className="text-[10px] text-gray-300 mt-1">
                        {tier === 'Standard Luxury' && 'ISO BWP Ply + HDMR finishes'}
                        {tier === 'Premium Architectural' && 'Italian PU + Acrylic + Fluted Oak'}
                        {tier === 'Haute Couture' && 'Imported Marble + Veneer + Smart Automation'}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Estimated Total Card Right */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/15 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-semibold uppercase tracking-widest">
                  <Calculator className="w-4 h-4" />
                  <span>Estimated Budget Range</span>
                </div>

                <div className="mt-4">
                  <span className="text-3xl sm:text-4xl font-serif-luxury font-bold text-white">
                    ₹{(estimatedTotal * 0.9).toLocaleString('en-IN')} - ₹{(estimatedTotal * 1.15).toLocaleString('en-IN')}
                  </span>
                  <p className="text-xs text-gray-400 mt-1">
                    *Approximate turnkey investment for {estRooms.length} rooms ({estPropertyType}) in {estFinishLevel} grade.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs text-gray-300">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>Includes 3D Renderings & Floor Blueprints</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>Includes Factory Precision Carpentry</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>45-Day Delivery & Installation Guarantee</span>
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenConsultationModal()}
                  className="w-full py-3.5 px-6 bg-[#C5A059] hover:bg-[#B38F46] text-[#0C1A24] font-bold text-xs uppercase tracking-widest rounded-xl transition shadow-lg flex items-center justify-center space-x-2"
                >
                  <span>Lock In This Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* STEP-BY-STEP WORKFLOW */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7E2D8] mb-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
              The ModForma Standard
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#0C1A24] mt-1">
              Guaranteed 45-Day Turnkey Journey
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-light mt-1">
              Rigorous milestones managed by certified project directors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3 bg-[#FAF9F6] p-6 rounded-2xl border border-[#E7E2D8]">
              <span className="text-sm font-bold text-[#005B60]">Phase 1 • Days 1-10</span>
              <h3 className="text-base font-semibold text-gray-900">Spatial Concept & 3D Render</h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed">
                Laser measurement of your apartment, ergonomics layout draft, selection of color boards, and approval of 3D blueprint walkthroughs.
              </p>
            </div>

            <div className="space-y-3 bg-[#FAF9F6] p-6 rounded-2xl border border-[#E7E2D8]">
              <span className="text-sm font-bold text-[#005B60]">Phase 2 • Days 11-35</span>
              <h3 className="text-base font-semibold text-gray-900">Precision Factory Joinery & Civil</h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed">
                CNC-driven cutting, zero-joint edge banding, electrical conduit layout, false ceiling construction, and primary painting coats.
              </p>
            </div>

            <div className="space-y-3 bg-[#FAF9F6] p-6 rounded-2xl border border-[#E7E2D8]">
              <span className="text-sm font-bold text-[#005B60]">Phase 3 • Days 36-45</span>
              <h3 className="text-base font-semibold text-gray-900">Assembly, Snag Audit & Handover</h3>
              <p className="text-xs text-gray-600 font-light leading-relaxed">
                Modular furniture assembly, soft furnishing styling, deep industrial cleaning, 140-point quality audit, and handover ceremony.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
