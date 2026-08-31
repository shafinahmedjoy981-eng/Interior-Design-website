import React, { useState } from 'react';
import { 
  ArrowRight, 
  Instagram, 
  Facebook, 
  Linkedin, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  Clock,
  Compass
} from 'lucide-react';
import { RoomCategory } from '../../types';

interface FooterProps {
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenConsultationModal
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="main-footer" className="w-full bg-[#08131B] text-gray-300">
      {/* Upper Teaser Banner */}
      <div className="bg-[#005B60] text-white py-6 px-4 sm:px-8 border-b border-teal-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-teal-200" />
            </div>
            <div>
              <h3 className="text-base font-serif-luxury font-medium tracking-wide">
                Ready to elevate your home?
              </h3>
              <p className="text-xs text-teal-100/90 font-light">
                Explore our collections or book a 1-on-1 complimentary design session.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              id="footer-explore-now-btn"
              type="button"
              onClick={() => onNavigate('collections')}
              className="px-6 py-2.5 bg-white text-[#005B60] hover:bg-gray-100 text-xs font-semibold uppercase tracking-wider rounded-lg transition shadow flex items-center space-x-1.5"
            >
              <span>Explore Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenConsultationModal()}
              className="px-6 py-2.5 bg-[#0C1A24] text-white hover:bg-[#162C3D] text-xs font-semibold uppercase tracking-wider rounded-lg transition shadow"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => onNavigate('home')}
              className="cursor-pointer inline-flex flex-col"
            >
              <span className="text-2xl font-serif-luxury font-bold tracking-tight text-white">
                ModForma
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-medium text-[#C5A059] -mt-1 pl-0.5">
                H O M E
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed font-light pr-4 max-w-sm">
              Contemporary furniture and intelligent interiors crafted for the way you live today. Experience centers across Mumbai, Delhi, Bengaluru, and Pune.
            </p>

            <div className="flex items-center space-x-3 text-gray-400 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 hover:text-white flex items-center justify-center transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 hover:text-white flex items-center justify-center transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 hover:text-white flex items-center justify-center transition">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              {['Living Room', 'Bedroom', 'Dining Room', 'Home Office', 'Storage Solutions'].map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', { category: c })}
                    className="hover:text-[#C5A059] transition"
                  >
                    {c}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="hover:text-[#C5A059] transition"
                >
                  New Arrivals
                </button>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <button type="button" onClick={() => onNavigate('collections')} className="hover:text-[#C5A059] transition">
                  Modular Furniture
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('collections', { category: 'Storage Solutions' })} className="hover:text-[#C5A059] transition">
                  Smart Storage
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('products')} className="hover:text-[#C5A059] transition">
                  Lighting & Lamps
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-[#C5A059] transition">
                  Materials & Finishes
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('projects')} className="hover:text-[#C5A059] transition">
                  Transformed Spaces
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#C5A059] transition">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-[#C5A059] transition">
                  Our Process
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('projects')} className="hover:text-[#C5A059] transition">
                  Project Gallery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#C5A059] transition">
                  Experience Centers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#C5A059] transition">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-4">
              Newsletter
            </h4>
            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              Stay inspired with curated architectural ideas, new launches & studio updates.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#005B60]/20 border border-[#005B60] rounded-xl text-xs text-teal-300 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you for joining our design circle.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  id="footer-newsletter-input"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-3.5 pr-10 py-2.5 bg-white/5 border border-white/15 rounded-xl text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#C5A059]"
                />
                <button
                  id="footer-newsletter-submit"
                  type="submit"
                  className="absolute right-1.5 top-1.5 p-1.5 bg-[#005B60] hover:bg-[#00484C] text-white rounded-lg transition"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} ModForma Home. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-300 cursor-pointer">Warranty & Care</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
