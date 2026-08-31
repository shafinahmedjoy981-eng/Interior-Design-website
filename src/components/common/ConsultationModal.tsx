import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  MapPin, 
  Home, 
  Sparkles, 
  Check, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  DollarSign,
  Phone,
  Mail,
  User
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { RoomCategory } from '../../types';
import { EXPERIENCE_CENTERS } from '../../data/initialData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoom?: RoomCategory;
}

const AVAILABLE_ROOMS: RoomCategory[] = [
  'Living Room',
  'Bedroom',
  'Dining Room',
  'Home Office',
  'Storage Solutions',
  'Kitchen & Bar',
  'Outdoor & Balcony'
];

const DESIGN_STYLES = [
  { id: 'Warm Minimalist', label: 'Warm Minimalist', desc: 'Earthy textures, limewash, natural woods' },
  { id: 'Contemporary Luxury', label: 'Contemporary Luxury', desc: 'Marble, brass accents, architectural lighting' },
  { id: 'Japandi', label: 'Japandi', desc: 'Japanese serenity meets Scandinavian craft' },
  { id: 'Mid-Century Modern', label: 'Mid-Century Modern', desc: 'Organic curves, warm walnut, iconic geometry' },
  { id: 'Timeless Elegance', label: 'Timeless Elegance', desc: 'Symmetrical grandeur, classical millwork' }
];

const BUDGET_TIERS = [
  '₹10 Lakh - ₹20 Lakh',
  '₹20 Lakh - ₹35 Lakh',
  '₹35 Lakh - ₹60 Lakh',
  '₹60 Lakh - ₹1 Crore+'
];

const TIME_SLOTS = [
  '10:30 AM - 12:00 PM',
  '02:00 PM - 03:30 PM',
  '04:00 PM - 05:30 PM',
  '06:00 PM - 07:30 PM'
];

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  preselectedRoom
}) => {
  const { addBooking } = useData();
  const { user } = useAuth();

  const [step, setStep] = useState<number>(1);
  const [selectedRooms, setSelectedRooms] = useState<RoomCategory[]>(
    preselectedRoom ? [preselectedRoom] : ['Living Room']
  );
  const [propertyType, setPropertyType] = useState('3 BHK Apartment');
  const [selectedStyle, setSelectedStyle] = useState('Contemporary Luxury');
  const [budget, setBudget] = useState('₹20 Lakh - ₹35 Lakh');
  const [consultationType, setConsultationType] = useState<'Experience Center' | 'Virtual 3D Consultation'>('Experience Center');
  const [experienceCenter, setExperienceCenter] = useState('Bandra Design Flagship (Mumbai)');
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('02:00 PM - 03:30 PM');
  const [clientName, setClientName] = useState(user?.displayName || '');
  const [clientEmail, setClientEmail] = useState(user?.email || '');
  const [clientPhone, setClientPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Mumbai');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleRoom = (room: RoomCategory) => {
    if (selectedRooms.includes(room)) {
      if (selectedRooms.length > 1) {
        setSelectedRooms(selectedRooms.filter(r => r !== room));
      }
    } else {
      setSelectedRooms([...selectedRooms, room]);
    }
  };

  const handleCompleteBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const bookingId = await addBooking({
        clientName: clientName || 'Valued Client',
        clientEmail: clientEmail || 'client@example.com',
        clientPhone: clientPhone || '+91 98000 00000',
        city,
        experienceCenter: consultationType === 'Experience Center' ? experienceCenter : 'Virtual 3D Studio',
        roomTypes: selectedRooms,
        propertyType,
        estimatedBudget: budget,
        preferredDate: date,
        preferredTime: timeSlot,
        projectScope: consultationType,
        designStylePreference: selectedStyle,
        notes
      });

      setConfirmedBookingId(bookingId);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setConfirmedBookingId(null);
    setStep(1);
    onClose();
  };

  return (
    <div id="consultation-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm overflow-y-auto">
      <div 
        id="consultation-modal-content"
        className="relative w-full max-w-2xl bg-[#FAF9F6] rounded-2xl shadow-2xl border border-[#E5DFD4] overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-[#0C1A24] px-8 py-6 text-white relative">
          <button
            id="consultation-modal-close"
            onClick={handleResetAndClose}
            className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2 text-[#C5A059] mb-1 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complimentary Design Session</span>
          </div>
          
          <h2 className="text-2xl font-serif-luxury font-medium">
            Book a Design Consultation
          </h2>
          <p className="text-sm text-gray-300 font-light mt-0.5">
            Collaborate with our lead architects to craft your bespoke dream space
          </p>

          {/* Stepper indicator if not finished */}
          {!confirmedBookingId && (
            <div className="flex items-center space-x-3 mt-5 pt-3 border-t border-white/15">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex-1 flex items-center">
                  <div 
                    className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                      s <= step ? 'bg-[#C5A059]' : 'bg-white/20'
                    }`} 
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-8 max-h-[75vh] overflow-y-auto">
          {confirmedBookingId ? (
            /* Success View */
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-[#005B60]/10 text-[#005B60] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#005B60]/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              
              <span className="text-xs font-semibold text-[#005B60] uppercase tracking-widest">
                Consultation Confirmed
              </span>
              <h3 className="text-2xl font-serif-luxury font-medium text-[#1E252B] mt-1 mb-2">
                We Look Forward to Designing With You
              </h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto mb-6">
                Your appointment request (Ref: <strong className="text-[#0C1A24]">{confirmedBookingId}</strong>) has been scheduled. Our lead interior consultant will connect with you to review your floor plan.
              </p>

              {/* Summary card */}
              <div className="bg-[#F3EFE6] rounded-xl p-5 border border-[#E2DBD0] text-left max-w-md mx-auto space-y-3 text-xs text-gray-700 mb-6">
                <div className="flex justify-between border-b border-[#E2DBD0] pb-2">
                  <span className="text-gray-500">Client:</span>
                  <span className="font-semibold text-gray-900">{clientName || 'Guest'} ({clientPhone})</span>
                </div>
                <div className="flex justify-between border-b border-[#E2DBD0] pb-2">
                  <span className="text-gray-500">Selected Spaces:</span>
                  <span className="font-semibold text-gray-900">{selectedRooms.join(', ')}</span>
                </div>
                <div className="flex justify-between border-b border-[#E2DBD0] pb-2">
                  <span className="text-gray-500">Format & Center:</span>
                  <span className="font-semibold text-gray-900">
                    {consultationType === 'Experience Center' ? experienceCenter : 'Virtual 3D Consultation'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date & Slot:</span>
                  <span className="font-semibold text-gray-900">{date} at {timeSlot}</span>
                </div>
              </div>

              <button
                id="consultation-success-done-btn"
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-2.5 bg-[#0C1A24] text-white text-sm font-medium rounded-xl hover:bg-[#162C3D] transition shadow"
              >
                Return to Studio
              </button>
            </div>
          ) : (
            <div>
              {/* Step 1: Rooms & Property Type */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-serif-luxury font-medium text-[#1E252B]">
                      1. Select the spaces you wish to transform
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Choose one or more rooms for your interior project
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {AVAILABLE_ROOMS.map((room) => {
                      const isSelected = selectedRooms.includes(room);
                      return (
                        <button
                          key={room}
                          type="button"
                          onClick={() => toggleRoom(room)}
                          className={`p-3 rounded-xl border text-left transition text-xs font-medium flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#005B60] text-white border-[#005B60] shadow-sm'
                              : 'bg-white text-gray-700 border-[#D5CEC2] hover:bg-gray-50'
                          }`}
                        >
                          <span>{room}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Property Type & Configuration
                    </label>
                    <select
                      id="booking-property-type-select"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-[#D5CEC2] rounded-xl text-sm focus:outline-none focus:border-[#005B60]"
                    >
                      <option value="2 BHK Apartment">2 BHK Apartment</option>
                      <option value="3 BHK Apartment">3 BHK Apartment</option>
                      <option value="4 BHK Luxury Apartment">4 BHK Luxury Apartment</option>
                      <option value="Duplex / Penthouse">Duplex / Penthouse</option>
                      <option value="Independent Villa / Bungalow">Independent Villa / Bungalow</option>
                      <option value="Commercial / Boutique Studio">Commercial / Boutique Studio</option>
                    </select>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-[#E5DFD4]">
                    <button
                      id="booking-step1-next-btn"
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center space-x-2 px-6 py-2.5 bg-[#0C1A24] text-white text-sm font-medium rounded-xl hover:bg-[#162C3D] transition shadow"
                    >
                      <span>Continue: Design Aesthetics</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Aesthetics & Budget */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-serif-luxury font-medium text-[#1E252B]">
                      2. Design style & investment range
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Help us match you with the specialist designer for your vision
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Preferred Design Language
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {DESIGN_STYLES.map((style) => {
                        const isSelected = selectedStyle === style.id;
                        return (
                          <div
                            key={style.id}
                            onClick={() => setSelectedStyle(style.id)}
                            className={`p-3.5 rounded-xl border cursor-pointer transition ${
                              isSelected
                                ? 'bg-[#FAF5ED] border-[#C5A059] ring-1 ring-[#C5A059]'
                                : 'bg-white border-[#D5CEC2] hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-gray-900">{style.label}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#C5A059]" />}
                            </div>
                            <p className="text-[11px] text-gray-500 mt-1">{style.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Estimated Project Budget
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {BUDGET_TIERS.map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setBudget(tier)}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-medium text-center transition ${
                            budget === tier
                              ? 'bg-[#005B60] text-white border-[#005B60]'
                              : 'bg-white text-gray-700 border-[#D5CEC2] hover:bg-gray-50'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-[#E5DFD4]">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-medium text-gray-600 hover:text-gray-900"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      id="booking-step2-next-btn"
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center space-x-2 px-6 py-2.5 bg-[#0C1A24] text-white text-sm font-medium rounded-xl hover:bg-[#162C3D] transition shadow"
                    >
                      <span>Continue: Format & Date</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Location, Date & Time Slot */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-serif-luxury font-medium text-[#1E252B]">
                      3. Consultation venue & schedule
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Choose to visit our experience centers or connect via virtual interactive studio
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      Consultation Format
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setConsultationType('Experience Center')}
                        className={`p-3 rounded-xl border text-left text-xs transition ${
                          consultationType === 'Experience Center'
                            ? 'bg-[#005B60] text-white border-[#005B60]'
                            : 'bg-white text-gray-700 border-[#D5CEC2] hover:bg-gray-50'
                        }`}
                      >
                        <p className="font-semibold">At Experience Center</p>
                        <p className={`text-[10px] mt-0.5 ${consultationType === 'Experience Center' ? 'text-teal-100' : 'text-gray-500'}`}>
                          Touch materials, see full mockup apartments
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setConsultationType('Virtual 3D Consultation')}
                        className={`p-3 rounded-xl border text-left text-xs transition ${
                          consultationType === 'Virtual 3D Consultation'
                            ? 'bg-[#005B60] text-white border-[#005B60]'
                            : 'bg-white text-gray-700 border-[#D5CEC2] hover:bg-gray-50'
                        }`}
                      >
                        <p className="font-semibold">Virtual 3D Studio</p>
                        <p className={`text-[10px] mt-0.5 ${consultationType === 'Virtual 3D Consultation' ? 'text-teal-100' : 'text-gray-500'}`}>
                          Live screen share & 3D floor plan review
                        </p>
                      </button>
                    </div>
                  </div>

                  {consultationType === 'Experience Center' && (
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Select Experience Center Flagship
                      </label>
                      <select
                        id="booking-center-select"
                        value={experienceCenter}
                        onChange={(e) => setExperienceCenter(e.target.value)}
                        className="w-full px-4 py-2.5 bg-white border border-[#D5CEC2] rounded-xl text-sm focus:outline-none focus:border-[#005B60]"
                      >
                        {EXPERIENCE_CENTERS.map(c => (
                          <option key={c.id} value={`${c.name} (${c.city})`}>
                            {c.city} - {c.name} ({c.address})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-[#005B60]" />
                        Preferred Date
                      </label>
                      <input
                        id="booking-date-input"
                        type="date"
                        required
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2 bg-white border border-[#D5CEC2] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center">
                        <Clock className="w-3.5 h-3.5 mr-1 text-[#005B60]" />
                        Time Slot
                      </label>
                      <select
                        id="booking-timeslot-select"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-3.5 py-2 bg-white border border-[#D5CEC2] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
                      >
                        {TIME_SLOTS.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-[#E5DFD4]">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-medium text-gray-600 hover:text-gray-900"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      id="booking-step3-next-btn"
                      type="button"
                      onClick={() => setStep(4)}
                      className="inline-flex items-center space-x-2 px-6 py-2.5 bg-[#0C1A24] text-white text-sm font-medium rounded-xl hover:bg-[#162C3D] transition shadow"
                    >
                      <span>Continue: Contact Info</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Contact & Confirm */}
              {step === 4 && (
                <form onSubmit={handleCompleteBooking} className="space-y-4">
                  <div>
                    <h3 className="text-lg font-serif-luxury font-medium text-[#1E252B]">
                      4. Your contact details
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      We'll send your consultation calendar invite and confirmation here
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                        <input
                          id="booking-client-name"
                          type="text"
                          required
                          placeholder="e.g. Radhika Sharma"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5CEC2] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                        <input
                          id="booking-client-phone"
                          type="tel"
                          required
                          placeholder="+91 98234 56789"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5CEC2] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                        <input
                          id="booking-client-email"
                          type="email"
                          required
                          placeholder="radhika@example.com"
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5CEC2] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                        Current City
                      </label>
                      <div className="relative">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                        <input
                          id="booking-client-city"
                          type="text"
                          placeholder="e.g. Mumbai / Delhi / Bengaluru"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5CEC2] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Notes or Floor Plan Details (Optional)
                    </label>
                    <textarea
                      id="booking-client-notes"
                      rows={2}
                      placeholder="Share your possession date, special requirements, or specific design questions..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#D5CEC2] rounded-xl text-xs focus:outline-none focus:border-[#005B60]"
                    />
                  </div>

                  <div className="flex justify-between pt-4 border-t border-[#E5DFD4]">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-medium text-gray-600 hover:text-gray-900"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      id="booking-submit-btn"
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center space-x-2 px-7 py-3 bg-[#005B60] hover:bg-[#00484C] text-white text-sm font-medium rounded-xl transition shadow-md disabled:opacity-50"
                    >
                      <span>{submitting ? 'Confirming Appointment...' : 'Confirm Free Consultation'}</span>
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
