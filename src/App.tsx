import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SolutionsSection } from './components/SolutionsSection';
import { ProductsCatalog } from './components/ProductsCatalog';
import { CropAdvisorTool } from './components/CropAdvisorTool';
import { SustainabilityImpact } from './components/SustainabilityImpact';
import { CaseStudies } from './components/CaseStudies';
import { FieldAdvisoryHub } from './components/FieldAdvisoryHub';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuoteInquiryDrawer } from './components/QuoteInquiryDrawer';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { PRODUCTS_CATALOG } from './data/agriData';
import { Product, SolutionPillar } from './types';
import { Check, ShoppingBag, PhoneCall } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'EN' | 'KH'>('EN');
  
  // Inquiry Basket State
  const [inquiryItems, setInquiryItems] = useState<{ product: Product; quantity: number }[]>([
    { product: PRODUCTS_CATALOG[0], quantity: 2 }, // pre-seed with TerraBio for immediate feel
    { product: PRODUCTS_CATALOG[2], quantity: 1 }  // pre-seed with NeemPro
  ]);

  // Modal States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [inquiryDrawerOpen, setInquiryDrawerOpen] = useState(false);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  
  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add Product to Inquiry
  const handleAddToInquiry = (product: Product) => {
    setInquiryItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
    showToast(lang === 'EN' ? `Added ${product.name} to Quote List` : `បានបញ្ចូល ${product.name} ទៅក្នុងបញ្ជី`);
  };

  const handleAddToInquiryWithQty = (product: Product, quantity: number) => {
    setInquiryItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: quantity }
            : item
        );
      } else {
        return [...prev, { product, quantity }];
      }
    });
    setSelectedProduct(null);
    showToast(lang === 'EN' ? `Added ${quantity} units of ${product.name}` : `បានបញ្ចូល ${quantity} កញ្ចប់`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setInquiryItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setInquiryItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearAll = () => {
    setInquiryItems([]);
  };

  // Apply Recommended Kit from Crop Advisor Simulator
  const handleApplyRecommendedKit = (productNames: string[]) => {
    const matchingProducts = PRODUCTS_CATALOG.filter(p => 
      productNames.some(name => p.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(p.name.toLowerCase()))
    );

    if (matchingProducts.length > 0) {
      matchingProducts.forEach(prod => {
        setInquiryItems(prev => {
          if (prev.some(item => item.product.id === prod.id)) return prev;
          return [...prev, { product: prod, quantity: 2 }];
        });
      });
      showToast(lang === 'EN' ? `Added ${matchingProducts.length} recommended kit products to inquiry!` : `បានបញ្ចូលកញ្ចប់ដំណាំទៅក្នុងបញ្ជី!`);
      setInquiryDrawerOpen(true);
    } else {
      // Fallback add first two
      handleAddToInquiry(PRODUCTS_CATALOG[0]);
      setInquiryDrawerOpen(true);
    }
  };

  const handleSelectSolutionForInquiry = (solution: SolutionPillar) => {
    setConsultationModalOpen(true);
  };

  const inquiryProductIds = inquiryItems.map(item => item.product.id);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1D2A20] flex flex-col selection:bg-[#2D6A4F] selection:text-white">
      
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#133E2B] text-white text-xs font-bold px-4 py-3 rounded-xl shadow-2xl border border-[#2D6A4F] flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <Check className="w-4 h-4 text-[#95D5B2]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        inquiryItems={inquiryItems}
        onOpenInquiryDrawer={() => setInquiryDrawerOpen(true)}
        onOpenConsultationModal={() => setConsultationModalOpen(true)}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection
          onExploreSolutions={() => {
            const el = document.getElementById('solutions-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenCalculator={() => {
            const el = document.getElementById('calculator-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenConsultation={() => setConsultationModalOpen(true)}
          lang={lang}
        />

        {/* 2. Sustainable Solutions Pillars */}
        <SolutionsSection
          onSelectSolutionForInquiry={handleSelectSolutionForInquiry}
          onFilterProductsByCategory={(cat) => {
            const el = document.getElementById('products-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          lang={lang}
        />

        {/* 3. Interactive Crop & ROI Advisor Simulator */}
        <CropAdvisorTool
          onApplyRecommendedKit={handleApplyRecommendedKit}
          onBookSoilTest={() => setConsultationModalOpen(true)}
          lang={lang}
        />

        {/* 4. Filterable Organic Products & Equipment Catalog */}
        <ProductsCatalog
          onSelectProduct={(prod) => setSelectedProduct(prod)}
          onAddToInquiry={handleAddToInquiry}
          inquiryProductIds={inquiryProductIds}
          lang={lang}
        />

        {/* 5. Measurable Sustainability & Ecological Impact */}
        <SustainabilityImpact
          lang={lang}
        />

        {/* 6. Farmer Testimonials & Regional Success Stories */}
        <CaseStudies
          lang={lang}
        />

        {/* 7. Field Agronomy & Knowledge Hub */}
        <FieldAdvisoryHub
          onOpenConsultation={() => setConsultationModalOpen(true)}
          lang={lang}
        />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Modals & Slide-out Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToInquiryWithQty={handleAddToInquiryWithQty}
        isInInquiry={selectedProduct ? inquiryProductIds.includes(selectedProduct.id) : false}
        lang={lang}
      />

      <QuoteInquiryDrawer
        isOpen={inquiryDrawerOpen}
        onClose={() => setInquiryDrawerOpen(false)}
        inquiryItems={inquiryItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
        lang={lang}
      />

      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        lang={lang}
      />

      {/* Floating Quick Action Button for Mobile Users */}
      <div className="fixed bottom-5 left-5 z-40 sm:hidden">
        <button
          onClick={() => setConsultationModalOpen(true)}
          className="flex items-center gap-2 bg-[#1B4D3E] text-white text-xs font-bold px-4 py-3 rounded-full shadow-xl border border-[#2D6A4F]"
        >
          <PhoneCall className="w-4 h-4 text-[#95D5B2]" />
          <span>{lang === 'EN' ? 'Agronomist' : 'ទាក់ទងអ្នកជំនាញ'}</span>
        </button>
      </div>

    </div>
  );
}
