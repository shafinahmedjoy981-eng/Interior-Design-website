import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  CalendarClock, 
  Heart, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  LogOut,
  Layers
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { RoomCategory } from '../types';

interface ProfilePageProps {
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
  onOpenConsultationModal: (room?: RoomCategory) => void;
  onOpenFavoritesDrawer: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  onNavigate,
  onOpenConsultationModal,
  onOpenFavoritesDrawer
}) => {
  const { user, updateUserProfile, logout } = useAuth();
  const { bookings, favoritesList } = useData();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Mumbai');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      displayName,
      phone,
      city
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const userBookings = bookings.filter(b => b.clientEmail === user?.email || !user);

  return (
    <div id="profile-page" className="w-full bg-[#FAF9F6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#005B60]">
            Client Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#0C1A24] mt-1">
            My Account & Consultations
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Profile Overview Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-[#E7E2D8] shadow-sm space-y-4 text-center">
              <div className="w-20 h-20 rounded-full bg-[#005B60] text-white flex items-center justify-center text-2xl font-serif-luxury font-bold mx-auto shadow-md">
                {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'C'}
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#0C1A24]">{user?.displayName || 'Valued Client'}</h3>
                <p className="text-xs text-gray-500">{user?.email || 'guest@modformahome.com'}</p>
                <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-[#005B60] px-2.5 py-0.5 rounded-full border border-teal-200">
                  {user?.role === 'designer' ? 'Lead Designer' : 'Design Enthusiast'}
                </span>
              </div>

              <div className="pt-4 border-t border-[#EFEAE1] flex justify-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={onOpenFavoritesDrawer}
                  className="p-2 text-gray-700 hover:text-[#005B60] flex items-center space-x-1"
                >
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span>Wishlist ({favoritesList.length})</span>
                </button>
              </div>

              <button
                type="button"
                onClick={logout}
                className="w-full py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl transition flex items-center justify-center space-x-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            {/* Quick Consultation CTA */}
            <div className="bg-[#0C1A24] text-white p-6 rounded-2xl shadow-md space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">Need Architectural Advice?</span>
              <h4 className="text-base font-serif-luxury font-bold">Schedule a Studio Session</h4>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                Connect with our senior architects for space planning and 3D estimates.
              </p>
              <button
                type="button"
                onClick={() => onOpenConsultationModal()}
                className="w-full py-2.5 bg-[#005B60] hover:bg-[#00484C] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition shadow"
              >
                Book Consultation
              </button>
            </div>
          </div>

          {/* Edit Profile & Consultation History */}
          <div className="lg:col-span-8 space-y-8">
            {/* Consultation History */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E7E2D8] shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-serif-luxury font-bold text-[#0C1A24]">
                  My Design Consultations
                </h2>
                <span className="text-xs text-gray-500">
                  {userBookings.length} booking(s)
                </span>
              </div>

              {userBookings.length === 0 ? (
                <div className="p-8 text-center bg-[#FAF9F6] rounded-xl border border-[#E7E2D8]">
                  <CalendarClock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-600 font-medium">No consultations scheduled yet.</p>
                  <button
                    type="button"
                    onClick={() => onOpenConsultationModal()}
                    className="mt-3 text-xs font-semibold text-[#005B60] hover:underline"
                  >
                    Schedule your complimentary session →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {userBookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-gray-900">{b.propertyType}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-teal-100 text-teal-800'
                          }`}>
                            {b.status}
                          </span>
                        </div>
                        <p className="text-gray-500">
                          {b.city} • Preferred: {b.preferredDate || 'Flexible'} ({b.preferredTime})
                        </p>
                        <p className="text-gray-600 font-light">
                          Rooms: {b.roomTypes.join(', ')}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-[11px] font-semibold text-[#005B60] bg-[#E6F3F4] px-2.5 py-1 rounded-lg">
                          Budget: {b.estimatedBudget}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Profile Settings Form */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E7E2D8] shadow-sm">
              <h2 className="text-lg font-serif-luxury font-bold text-[#0C1A24] mb-4">
                Personal Details & Contact
              </h2>

              {savedSuccess && (
                <div className="mb-4 p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Your profile details were updated!</span>
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">Display Name</label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl focus:outline-none focus:border-[#005B60]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl focus:outline-none focus:border-[#005B60]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Primary Residence City</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-gray-800 focus:outline-none focus:border-[#005B60]"
                  >
                    <option value="Mumbai">Mumbai</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Pune">Pune</option>
                    <option value="Hyderabad">Hyderabad</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#005B60] hover:bg-[#00484C] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition shadow"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
