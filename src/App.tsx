import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProfilePage } from './pages/ProfilePage';
import { DesignerCmsPage } from './pages/DesignerCmsPage';

import { AuthModal } from './components/common/AuthModal';
import { ConsultationModal } from './components/common/ConsultationModal';
import { QuickViewModal } from './components/common/QuickViewModal';
import { FavoritesDrawer } from './components/common/FavoritesDrawer';
import { FurnitureProduct, RoomCategory } from './types';
import { useAuth } from './context/AuthContext';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [pageParams, setPageParams] = useState<{ id?: string; category?: string; filter?: string }>({});

  // Modals state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [consultationPreselectedRoom, setConsultationPreselectedRoom] = useState<RoomCategory | undefined>(undefined);
  const [quickViewProduct, setQuickViewProduct] = useState<FurnitureProduct | null>(null);
  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);

  const { isDesignerOrAdmin } = useAuth();

  // Scroll to top on page transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, pageParams]);

  const handleNavigate = (page: string, params?: { id?: string; category?: string; filter?: string }) => {
    setCurrentPage(page);
    setPageParams(params || {});
  };

  const handleOpenConsultationModal = (room?: RoomCategory) => {
    setConsultationPreselectedRoom(room);
    setConsultationModalOpen(true);
  };

  const handleFavoritesNavigate = (type: 'project' | 'product' | 'collection', id: string) => {
    setFavoritesDrawerOpen(false);
    if (type === 'project') {
      handleNavigate('project-detail', { id });
    } else if (type === 'product') {
      handleNavigate('product-detail', { id });
    } else {
      handleNavigate('collections', { category: id });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1E252B] font-sans antialiased selection:bg-[#005B60]/20 selection:text-[#005B60]">
      {/* Navigation Header */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onOpenConsultationModal={handleOpenConsultationModal}
        onOpenFavoritesDrawer={() => setFavoritesDrawerOpen(true)}
      />

      {/* Main Routed Page Content */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
            onQuickViewProduct={(prod) => setQuickViewProduct(prod)}
          />
        )}

        {currentPage === 'collections' && (
          <CollectionsPage
            initialCategory={pageParams.category}
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
          />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
          />
        )}

        {currentPage === 'project-detail' && (
          <ProjectDetailPage
            projectId={pageParams.id || ''}
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
          />
        )}

        {currentPage === 'products' && (
          <ProductsPage
            initialCategory={pageParams.category || 'All Categories'}
            onNavigate={handleNavigate}
            onQuickViewProduct={(prod) => setQuickViewProduct(prod)}
            onOpenConsultationModal={handleOpenConsultationModal}
          />
        )}

        {currentPage === 'product-detail' && (
          <ProductDetailPage
            productId={pageParams.id || ''}
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
          />
        )}

        {currentPage === 'profile' && (
          <ProfilePage
            onNavigate={handleNavigate}
            onOpenConsultationModal={handleOpenConsultationModal}
            onOpenFavoritesDrawer={() => setFavoritesDrawerOpen(true)}
          />
        )}

        {currentPage === 'designer-cms' && (
          <DesignerCmsPage
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenConsultationModal={handleOpenConsultationModal}
      />

      {/* Global Modals & Drawers */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        preselectedRoom={consultationPreselectedRoom}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onViewDetails={(productId) => handleNavigate('product-detail', { id: productId })}
        onBookConsultation={() => handleOpenConsultationModal(quickViewProduct?.category)}
      />

      <FavoritesDrawer
        isOpen={favoritesDrawerOpen}
        onClose={() => setFavoritesDrawerOpen(false)}
        onNavigateToItem={handleFavoritesNavigate}
        onBookConsultation={() => {
          setFavoritesDrawerOpen(false);
          handleOpenConsultationModal();
        }}
      />
    </div>
  );
}
