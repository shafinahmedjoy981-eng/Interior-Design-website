import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  Calendar,
  ArrowRight
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { RoomCategory } from '../types';

interface ContactPageProps {
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
}

const EXPERIENCE_CENTERS = [
  {
    city: 'Mumbai',
    name: 'ModForma Flagship • Lower Parel',
    address: 'Unit 402, High Street Palladium, Senapati Bapat Marg, Lower Parel, Mumbai 400013',
    phone: '+91 22 4988 7700',
    email: 'mumbai@modformahome.com',
    hours: 'Monday – Sunday: 10:30 AM – 8:30 PM',
    mapQuery: 'Lower+Parel+Mumbai'
  },
  {
    city: 'Bengaluru',
    name: 'ModForma Studio • Indiranagar',
    address: '100 Feet Road, 12th Main Junction, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    phone: '+91 80 4122 3344',
    email: 'bengaluru@modformahome.com',
    hours: 'Monday – Sunday: 10:30 AM – 8:30 PM',
    mapQuery: 'Indiranagar+Bengaluru'
  },
  {
    city: 'Delhi NCR',
    name: 'ModForma Atelier • MG Road',
    address: 'Sector 28, Near IFFCO Chowk, MG Road Design Corridor, Gurugram 122002',
    phone: '+91 124 455 6677',
    email: 'delhi@modformahome.com',
    hours: 'Tuesday – Sunday: 11:00 AM – 8:00 PM (Mon Closed)',
    mapQuery: 'MG+Road+Gurugram'
  },
  {
    city: 'Pune',
    name: 'ModForma Studio • Koregaon Park',
    address: 'Lane 7, North Main Road, Koregaon Park, Pune 411001',
    phone: '+91 20 6677 8899',
    email: 'pune@modformahome.com',
    hours: 'Monday – Sunday: 10:30 AM – 8:00 PM',
    mapQuery: 'Koregaon+Park+Pune'
  }
];

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenConsultationModal
}) => {
  const { addContactInquiry } = useData();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [center, setCenter] = useState('Mumbai');
  const [subject, setSubject] = useState('General Consultation Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    addContactInquiry({
      name,
      email,
      phone,
      experienceCenter: center,
      subject,
      message
    });

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div id="contact-page" className="w-full bg-[#FAF9F6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
            Experience Centers & Studio Inquiries
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#0C1A24] mt-1 tracking-tight">
            Connect with ModForma
          </h1>
          <p className="text-sm sm:text-base text-gray-600 font-light mt-3 leading-relaxed">
            Visit our physical experience centers to explore full mock setups of modular kitchens, master suites, and bespoke joinery.
          </p>
        </div>

        {/* Experience Centers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {EXPERIENCE_CENTERS.map((ec, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-[#E7E2D8] shadow-sm hover:border-[#005B60]/40 transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#005B60] bg-[#E6F3F4] px-2.5 py-0.5 rounded-full">
                  {ec.city}
                </span>
                <h3 className="text-sm font-bold text-[#0C1A24] leading-snug">
                  {ec.name}
                </h3>
                <p className="text-xs text-gray-600 font-light leading-relaxed flex items-start space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                  <span>{ec.address}</span>
                </p>
                <p className="text-xs text-gray-600 font-light flex items-center space-x-1.5">
                  <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{ec.phone}</span>
                </p>
                <p className="text-[11px] text-gray-500 font-light flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{ec.hours}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-[#EFEAE1]">
                <button
                  type="button"
                  onClick={() => onOpenConsultationModal()}
                  className="w-full py-2 bg-[#FAF9F6] hover:bg-[#005B60] hover:text-white border border-[#DCD5C9] text-xs font-semibold uppercase tracking-wider rounded-xl transition text-center"
                >
                  Schedule Visit
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form & Studio Concierge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white rounded-3xl p-8 sm:p-12 border border-[#E7E2D8] shadow-sm">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
                Write to Our Concierge
              </span>
              <h2 className="text-2xl font-serif-luxury font-bold text-[#0C1A24] mt-1">
                Send Us a Message
              </h2>
              <p className="text-xs text-gray-500 font-light mt-1">
                Have a question regarding custom furniture, commercial inquiries, or project timelines?
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-800 text-xs flex items-center space-x-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm">Thank you for getting in touch!</h4>
                  <p className="mt-0.5">A senior design manager from your selected experience center will contact you within 24 hours.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rohini Deshmukh"
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl focus:outline-none focus:border-[#005B60]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. rohini@example.com"
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl focus:outline-none focus:border-[#005B60]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl focus:outline-none focus:border-[#005B60]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">Preferred Center</label>
                    <select
                      value={center}
                      onChange={(e) => setCenter(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-gray-800 focus:outline-none focus:border-[#005B60]"
                    >
                      <option value="Mumbai">Mumbai (Lower Parel)</option>
                      <option value="Bengaluru">Bengaluru (Indiranagar)</option>
                      <option value="Delhi NCR">Delhi NCR (MG Road)</option>
                      <option value="Pune">Pune (Koregaon Park)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl focus:outline-none focus:border-[#005B60]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">How can we assist you? *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your apartment size, specific furniture requests, or preferred consultation dates..."
                    className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl focus:outline-none focus:border-[#005B60]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#005B60] hover:bg-[#00484C] text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition shadow flex items-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Direct Contacts Box */}
          <div className="lg:col-span-5 bg-[#FAF9F6] p-6 sm:p-8 rounded-2xl border border-[#E7E2D8] flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#005B60]">
                Direct Line
              </span>
              <h3 className="text-xl font-serif-luxury font-bold text-[#0C1A24] mt-1 mb-4">
                National Concierge Desk
              </h3>

              <div className="space-y-4 text-xs text-gray-700">
                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-[#005B60] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Toll Free Phone</span>
                    <span>1800 123 4567 (Mon-Sat, 9am - 8pm)</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-[#005B60] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">General Mail</span>
                    <span>concierge@modformahome.com</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Building2 className="w-4 h-4 text-[#005B60] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900 block">Corporate Studio Headquarters</span>
                    <span>ModForma Design Pavilion, Tower C, One International Center, Mumbai 400013</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#FAF5ED] rounded-xl border border-[#EAE0D0] text-xs">
              <span className="font-bold text-[#8C6D23] uppercase text-[10px]">Instant WhatsApp Assistance</span>
              <p className="text-gray-700 font-light mt-1">
                Prefer quick photo sharing and floor-plan estimates on WhatsApp? Connect instantly at +91 99887 76655.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
