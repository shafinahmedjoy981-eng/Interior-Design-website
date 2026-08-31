import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CalendarClock, 
  FolderPlus, 
  PackagePlus, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Plus, 
  Sparkles, 
  ChevronRight, 
  Check, 
  X, 
  Search,
  Maximize2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Project, FurnitureProduct, RoomCategory, DesignStyle } from '../types';

interface DesignerCmsPageProps {
  onNavigate: (page: string, params?: { id?: string; category?: string; filter?: string }) => void;
}

export const DesignerCmsPage: React.FC<DesignerCmsPageProps> = ({ onNavigate }) => {
  const { user, isDesignerOrAdmin } = useAuth();
  const { 
    bookings, 
    updateBookingStatus, 
    projects, 
    addProject, 
    deleteProject, 
    products, 
    addProduct, 
    deleteProduct,
    contactInquiries
  } = useData();

  const [activeTab, setActiveTab] = useState<'bookings' | 'projects' | 'products' | 'inquiries'>('bookings');

  // New Project Form Modal / State
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: '',
    subtitle: '',
    category: 'Living Room',
    location: 'Worli, Mumbai',
    city: 'Mumbai',
    area: '2,200 sq ft',
    propertyType: '3 BHK High-Rise Apartment',
    style: 'Contemporary Luxury',
    duration: '45 Days',
    budgetRange: '₹30L - ₹40L',
    coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    description: '',
    designHighlights: ['Bespoke fluted wall paneling', 'Concealed LED mood cove', 'Custom Italian marble island'],
    materials: ['Natural Oak Veneer', 'Brushed Brass', 'Statuario Marble'],
    specifications: {
      flooring: 'Italian Botticino Marble',
      lighting: 'Custom Architectural Recessed 3000K',
      millwork: 'BWP Marine Ply with Anti-Fingerprint PU'
    }
  });

  // New Product Form Modal / State
  const [showNewProductModal, setShowNewProductModal] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<FurnitureProduct>>({
    name: '',
    category: 'Living Room',
    subcategory: 'Modular Sofas',
    style: 'Contemporary Luxury',
    price: 85000,
    originalPrice: 98000,
    inStock: true,
    leadTime: '3 weeks',
    dimensions: {
      width: '280 cm',
      depth: '105 cm',
      height: '82 cm'
    },
    materials: ['Seasoned Teakwood frame', 'Bouclé Performance Textile', 'High-Resilience Foam'],
    colors: [
      { name: 'Warm Oatmeal', hex: '#E6DFC8' },
      { name: 'Charcoal Slate', hex: '#374151' },
      { name: 'Forest Moss', hex: '#2D4A3E' }
    ],
    description: '',
    features: ['Modular interlocking brackets', 'Stain-resistant nanotech coating', 'Solid brass leg accents'],
    coverImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80'
  });

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) return;

    addProject({
      ...newProject,
      images: [newProject.coverImage || ''],
      designerId: user?.uid || 'designer-1',
      designerName: user?.displayName || 'Lead Architect Aarav Mehta'
    } as any);

    setShowNewProjectModal(false);
    setActiveTab('projects');
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.description) return;

    addProduct({
      ...newProduct,
      images: [newProduct.coverImage || ''],
      rating: 4.9,
      reviewsCount: 1
    } as any);

    setShowNewProductModal(false);
    setActiveTab('products');
  };

  return (
    <div id="designer-cms-page" className="w-full bg-[#FAF9F6] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Header Bar */}
        <div className="bg-[#0C1A24] text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-semibold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Management & CMS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold">
              Designer Studio Workspace
            </h1>
            <p className="text-xs text-gray-300 font-light mt-1">
              Welcome, <strong className="text-white">{user?.displayName || 'Studio Designer'}</strong>. Manage consultation leads, publish portfolio homes, and add bespoke furniture catalog pieces.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowNewProjectModal(true)}
              className="px-4 py-2.5 bg-[#005B60] hover:bg-[#00484C] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition flex items-center space-x-1.5 shadow"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Publish Project</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNewProductModal(true)}
              className="px-4 py-2.5 bg-white text-[#0C1A24] hover:bg-gray-100 text-xs font-semibold uppercase tracking-wider rounded-xl transition flex items-center space-x-1.5 shadow"
            >
              <PackagePlus className="w-4 h-4" />
              <span>Add Furniture</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 border-b border-[#E7E2D8] mb-8 pb-1 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('bookings')}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider rounded-t-xl transition flex items-center space-x-2 ${
              activeTab === 'bookings'
                ? 'bg-white text-[#005B60] border-t-2 border-t-[#005B60] shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <CalendarClock className="w-4 h-4" />
            <span>Consultation Leads ({bookings.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider rounded-t-xl transition flex items-center space-x-2 ${
              activeTab === 'projects'
                ? 'bg-white text-[#005B60] border-t-2 border-t-[#005B60] shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <FolderPlus className="w-4 h-4" />
            <span>Portfolio Projects ({projects.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider rounded-t-xl transition flex items-center space-x-2 ${
              activeTab === 'products'
                ? 'bg-white text-[#005B60] border-t-2 border-t-[#005B60] shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <PackagePlus className="w-4 h-4" />
            <span>Furniture Catalog ({products.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider rounded-t-xl transition flex items-center space-x-2 ${
              activeTab === 'inquiries'
                ? 'bg-white text-[#005B60] border-t-2 border-t-[#005B60] shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>General Inquiries ({contactInquiries.length})</span>
          </button>
        </div>

        {/* TAB CONTENT: 1. BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-2xl border border-[#E7E2D8] p-6 shadow-sm">
            <h2 className="text-lg font-serif-luxury font-bold text-[#0C1A24] mb-4">
              Client Design Consultations
            </h2>

            {bookings.length === 0 ? (
              <p className="text-xs text-gray-500 py-8 text-center">No consultation bookings recorded yet.</p>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-5 rounded-xl bg-[#FAF9F6] border border-[#E7E2D8] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-gray-900">{b.clientName}</span>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.status === 'in_progress'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-teal-100 text-teal-800'
                        }`}>
                          {b.status.replace('_', ' ')}
                        </span>
                      </div>

                      <p className="text-xs text-gray-600">
                        {b.clientEmail} • {b.clientPhone} • <strong className="text-gray-800">{b.city}</strong>
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {b.roomTypes.map((r, i) => (
                          <span key={i} className="text-[10px] bg-white border border-[#D5CEC2] px-2 py-0.5 rounded text-gray-700">
                            {r}
                          </span>
                        ))}
                        <span className="text-[10px] bg-[#FAF0E1] text-[#8C6D23] px-2 py-0.5 rounded font-medium">
                          Budget: {b.estimatedBudget}
                        </span>
                      </div>

                      {b.notes && (
                        <p className="text-xs text-gray-500 italic mt-1 bg-white p-2 rounded border border-[#EAE5DC]">
                          Note: "{b.notes}"
                        </p>
                      )}
                    </div>

                    {/* Status update controls */}
                    <div className="flex items-center space-x-2 shrink-0">
                      <select
                        value={b.status}
                        onChange={(e) => updateBookingStatus(b.id, e.target.value as any)}
                        className="bg-white border border-[#D5CEC2] rounded-xl px-3 py-1.5 text-xs text-gray-800 font-semibold focus:outline-none focus:border-[#005B60]"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB CONTENT: 2. PROJECTS */}
        {activeTab === 'projects' && (
          <div className="bg-white rounded-2xl border border-[#E7E2D8] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-serif-luxury font-bold text-[#0C1A24]">
                Published Architectural Projects
              </h2>
              <button
                type="button"
                onClick={() => setShowNewProjectModal(true)}
                className="px-4 py-2 bg-[#005B60] text-white text-xs font-semibold uppercase tracking-wider rounded-xl flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <div key={p.id} className="bg-[#FAF9F6] rounded-xl border border-[#E7E2D8] overflow-hidden flex flex-col justify-between">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 bg-[#0C1A24]/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                      {p.city}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-[#0C1A24]">{p.title}</h3>
                      <p className="text-xs text-gray-500">{p.propertyType} • {p.area}</p>
                    </div>
                    <div className="pt-3 mt-3 border-t border-[#EFEAE1] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onNavigate('project-detail', { id: p.id })}
                        className="text-xs text-[#005B60] font-semibold hover:underline"
                      >
                        Preview Live →
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProject(p.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        title="Delete project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB CONTENT: 3. PRODUCTS */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-2xl border border-[#E7E2D8] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-serif-luxury font-bold text-[#0C1A24]">
                Bespoke Furniture Catalog
              </h2>
              <button
                type="button"
                onClick={() => setShowNewProductModal(true)}
                className="px-4 py-2 bg-[#005B60] text-white text-xs font-semibold uppercase tracking-wider rounded-xl flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Piece</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((prod) => (
                <div key={prod.id} className="bg-[#FAF9F6] rounded-xl border border-[#E7E2D8] overflow-hidden flex flex-col justify-between">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img src={prod.coverImage} alt={prod.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-400">{prod.category}</span>
                      <h3 className="text-xs font-semibold text-[#0C1A24] truncate">{prod.name}</h3>
                      <p className="text-xs font-bold text-[#0C1A24] mt-1">₹{prod.price.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="pt-2 mt-2 border-t border-[#EFEAE1] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onNavigate('product-detail', { id: prod.id })}
                        className="text-[11px] text-[#005B60] font-semibold hover:underline"
                      >
                        Inspect →
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(prod.id)}
                        className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                        title="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB CONTENT: 4. INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-2xl border border-[#E7E2D8] p-6 shadow-sm">
            <h2 className="text-lg font-serif-luxury font-bold text-[#0C1A24] mb-4">
              Direct Client Inquiries & Messages
            </h2>

            {contactInquiries.length === 0 ? (
              <p className="text-xs text-gray-500 py-8 text-center">No contact inquiries received yet.</p>
            ) : (
              <div className="space-y-3">
                {contactInquiries.map((inq) => (
                  <div key={inq.id} className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D8] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-900">{inq.name} ({inq.email})</span>
                      <span className="text-[10px] text-[#005B60] font-semibold bg-[#E6F3F4] px-2 py-0.5 rounded">
                        {inq.experienceCenter} Center
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gray-800">{inq.subject}</p>
                    <p className="text-xs text-gray-600 font-light">{inq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* CREATE PROJECT MODAL */}
      {showNewProjectModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-2xl border border-[#E7E2D8] my-8 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E7E2D8] mb-4">
              <h3 className="text-lg font-serif-luxury font-bold text-[#0C1A24]">
                Publish New Interior Project
              </h3>
              <button onClick={() => setShowNewProjectModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="e.g. The Elysian Penthouse"
                  className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    value={newProject.city}
                    onChange={(e) => setNewProject({ ...newProject, city: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Specific Location</label>
                  <input
                    type="text"
                    value={newProject.location}
                    onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Room Category</label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-gray-800"
                  >
                    {['Living Room', 'Bedroom', 'Dining Room', 'Home Office', 'Storage Solutions'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Design Style</label>
                  <select
                    value={newProject.style}
                    onChange={(e) => setNewProject({ ...newProject, style: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-gray-800"
                  >
                    {['Contemporary Luxury', 'Warm Minimalist', 'Japandi', 'Timeless Elegance', 'Nordic Sanctuary'].map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Cover Image URL *</label>
                <input
                  type="url"
                  required
                  value={newProject.coverImage}
                  onChange={(e) => setNewProject({ ...newProject, coverImage: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Project Concept & Scope Description *</label>
                <textarea
                  rows={3}
                  required
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  placeholder="Describe architectural layout, joinery features, lighting..."
                  className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                />
              </div>

              <div className="pt-3 border-t border-[#E7E2D8] flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowNewProjectModal(false)}
                  className="px-4 py-2 border border-[#D5CEC2] rounded-xl text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#005B60] text-white font-semibold rounded-xl"
                >
                  Publish Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE PRODUCT MODAL */}
      {showNewProductModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-2xl border border-[#E7E2D8] my-8 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E7E2D8] mb-4">
              <h3 className="text-lg font-serif-luxury font-bold text-[#0C1A24]">
                Add Bespoke Furniture Piece
              </h3>
              <button onClick={() => setShowNewProductModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="e.g. Aurelia Fluted Walnut Credenza"
                  className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl text-gray-800"
                  >
                    {['Living Room', 'Bedroom', 'Dining Room', 'Home Office', 'Storage Solutions'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Subcategory</label>
                  <input
                    type="text"
                    value={newProduct.subcategory}
                    onChange={(e) => setNewProduct({ ...newProduct, subcategory: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Cover Image URL *</label>
                  <input
                    type="url"
                    required
                    value={newProduct.coverImage}
                    onChange={(e) => setNewProduct({ ...newProduct, coverImage: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Product Description *</label>
                <textarea
                  rows={3}
                  required
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Detailed material story and joinery specifications..."
                  className="w-full px-3.5 py-2 bg-[#FAF9F6] border border-[#E7E2D8] rounded-xl"
                />
              </div>

              <div className="pt-3 border-t border-[#E7E2D8] flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowNewProductModal(false)}
                  className="px-4 py-2 border border-[#D5CEC2] rounded-xl text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#005B60] text-white font-semibold rounded-xl"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
