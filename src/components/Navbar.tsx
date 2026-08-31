import React, { useState } from 'react';
import { Leaf, Phone, ShoppingBag, Menu, X, Globe, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  inquiryItems: { product: Product; quantity: number }[];
  onOpenInquiryDrawer: () => void;
  onOpenConsultationModal: () => void;
  lang: 'EN' | 'KH';
  setLang: (lang: 'EN' | 'KH') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  inquiryItems,
  onOpenInquiryDrawer,
  onOpenConsultationModal,
  lang,
  setLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalItems = inquiryItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Utility Banner */}
      <div id="top-announcement-bar" className="bg-[#133E2B] text-[#E8F0EA] text-xs font-medium py-2 px-4 border-b border-[#245E48]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center bg-[#2D6A4F] text-[#95D5B2] px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wide">
              {lang === 'EN' ? '2026 ORGANIC HARVEST' : 'រដូវកាលសរីរាង្គ ២០២៦'}
            </span>
            <span>
              {lang === 'EN' 
                ? 'Certified Organic Bio-Inputs & Drip Irrigation Packages with On-Farm Agronomist Support' 
                : 'ជីសរីរាង្គជីវសាស្រ្ត និងប្រព័ន្ធស្រោចស្រពឆ្លាតវៃ ព្រមទាំងសេវាពិគ្រោះយោបល់ផ្ទាល់'}
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-[#A3C4BC]">
            <a href="tel:+85512800900" className="flex items-center gap-1 hover:text-white transition-colors">
              <Phone className="w-3 h-3 text-[#D97736]" />
              <span>+855 (0) 23 888 678 / +855 12 800 900</span>
            </a>
            <span className="hidden md:inline">|</span>
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-white" onClick={() => setLang(lang === 'EN' ? 'KH' : 'EN')}>
              <Globe className="w-3 h-3 text-[#52B788]" />
              <span className="font-semibold">{lang === 'EN' ? 'ខ្មែរ (KH)' : 'English (EN)'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header id="main-navigation-header" className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E8E2D5] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1B4D3E] to-[#2D6A4F] flex items-center justify-center shadow-md shadow-[#1B4D3E]/15 group-hover:scale-105 transition-transform">
                <Leaf className="w-6 h-6 text-[#95D5B2]" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading font-extrabold text-xl tracking-tight text-[#133E2B]">
                    SRE<span className="text-[#D97736]">MEAS</span>
                  </span>
                  <span className="bg-[#EBF2EB] text-[#2D6A4F] text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-[#C5DDC5] uppercase tracking-wider">
                    Chamkalue Branch
                  </span>
                </div>
                <span className="text-[11px] font-semibold tracking-wide text-[#5C6F64]">
                  {lang === 'EN' ? 'Sustainable Agri-Solutions' : 'ស្រែមាស • សាខាចំការលើ'}
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-[14px] font-semibold text-[#334D3D]">
              <button 
                id="nav-link-solutions"
                onClick={() => scrollTo('solutions-section')}
                className="hover:text-[#133E2B] transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-[#2D6A4F] after:absolute after:bottom-0 after:left-0 after:transition-all cursor-pointer"
              >
                {lang === 'EN' ? 'Agri-Solutions' : 'ដំណោះស្រាយកសិកម្ម'}
              </button>
              <button 
                id="nav-link-products"
                onClick={() => scrollTo('products-section')}
                className="hover:text-[#133E2B] transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-[#2D6A4F] after:absolute after:bottom-0 after:left-0 after:transition-all cursor-pointer"
              >
                {lang === 'EN' ? 'Organic Products' : 'ផលិតផលសរីរាង្គ'}
              </button>
              <button 
                id="nav-link-calculator"
                onClick={() => scrollTo('calculator-section')}
                className="hover:text-[#133E2B] transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-[#2D6A4F] after:absolute after:bottom-0 after:left-0 after:transition-all cursor-pointer flex items-center gap-1.5 text-[#A45A2A]"
              >
                <span className="w-2 h-2 rounded-full bg-[#D97736] animate-pulse"></span>
                {lang === 'EN' ? 'Crop & ROI Advisor' : 'កម្មវិធីគណនាផលចំណេញ'}
              </button>
              <button 
                id="nav-link-impact"
                onClick={() => scrollTo('impact-section')}
                className="hover:text-[#133E2B] transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-[#2D6A4F] after:absolute after:bottom-0 after:left-0 after:transition-all cursor-pointer"
              >
                {lang === 'EN' ? 'Impact & Soil' : 'ផលប៉ះពាល់ និងដី'}
              </button>
              <button 
                id="nav-link-stories"
                onClick={() => scrollTo('stories-section')}
                className="hover:text-[#133E2B] transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-[#2D6A4F] after:absolute after:bottom-0 after:left-0 after:transition-all cursor-pointer"
              >
                {lang === 'EN' ? 'Farmer Stories' : 'បទពិសោធន៍កសិករ'}
              </button>
              <button 
                id="nav-link-advisory"
                onClick={() => scrollTo('advisory-section')}
                className="hover:text-[#133E2B] transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-[#2D6A4F] after:absolute after:bottom-0 after:left-0 after:transition-all cursor-pointer"
              >
                {lang === 'EN' ? 'Agronomy Hub' : 'ចំណេះដឹងកសិកម្ម'}
              </button>
            </nav>

            {/* Actions: Consultation & Inquiry Cart */}
            <div className="flex items-center gap-3">
              <button
                id="open-consultation-modal-btn"
                onClick={onOpenConsultationModal}
                className="hidden sm:inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#133E2B] text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm hover:shadow transition-all"
              >
                <Calendar className="w-3.5 h-3.5 text-[#95D5B2]" />
                <span>{lang === 'EN' ? 'Book Field Agronomist' : 'កក់អ្នកជំនាញដី'}</span>
              </button>

              <button
                id="open-inquiry-cart-btn"
                onClick={onOpenInquiryDrawer}
                className="relative flex items-center gap-2 bg-[#EFECE4] hover:bg-[#E4DFD3] text-[#133E2B] text-xs font-semibold px-3.5 py-2.5 rounded-lg border border-[#D5CEC0] transition-colors"
                title="View Inquiry Basket"
              >
                <ShoppingBag className="w-4 h-4 text-[#2D6A4F]" />
                <span className="hidden md:inline">{lang === 'EN' ? 'Inquiry List' : 'បញ្ជីស្នើសុំតម្លៃ'}</span>
                {totalItems > 0 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#D97736] text-white text-[11px] font-bold">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-[#133E2B] hover:bg-[#EFECE4] transition-colors"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div id="mobile-navigation-drawer" className="lg:hidden bg-[#FAF8F5] border-b border-[#E8E2D5] px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-1 gap-2 text-sm font-semibold text-[#1D2A20]">
              <button 
                onClick={() => scrollTo('solutions-section')}
                className="text-left px-3 py-2 rounded-md hover:bg-[#EFECE4] transition-colors"
              >
                🌿 {lang === 'EN' ? 'Sustainable Agri-Solutions' : 'ដំណោះស្រាយកសិកម្មចីរភាព'}
              </button>
              <button 
                onClick={() => scrollTo('products-section')}
                className="text-left px-3 py-2 rounded-md hover:bg-[#EFECE4] transition-colors"
              >
                🌾 {lang === 'EN' ? 'Organic Products & Bio-Fertilizers' : 'ផលិតផលសរីរាង្គ និងជីជីវសាស្រ្ត'}
              </button>
              <button 
                onClick={() => scrollTo('calculator-section')}
                className="text-left px-3 py-2 rounded-md hover:bg-[#EFECE4] transition-colors text-[#A45A2A]"
              >
                📊 {lang === 'EN' ? 'Interactive Crop & ROI Calculator' : 'កម្មវិធីគណនាផលចំណេញ'}
              </button>
              <button 
                onClick={() => scrollTo('impact-section')}
                className="text-left px-3 py-2 rounded-md hover:bg-[#EFECE4] transition-colors"
              >
                🌍 {lang === 'EN' ? 'Ecological Impact & Soil Health' : 'ផលប៉ះពាល់ និងសុខភាពដី'}
              </button>
              <button 
                onClick={() => scrollTo('stories-section')}
                className="text-left px-3 py-2 rounded-md hover:bg-[#EFECE4] transition-colors"
              >
                🧑‍🌾 {lang === 'EN' ? 'Farmer Success Stories' : 'បទពិសោធន៍កសិករគំរូ'}
              </button>
              <button 
                onClick={() => scrollTo('advisory-section')}
                className="text-left px-3 py-2 rounded-md hover:bg-[#EFECE4] transition-colors"
              >
                📚 {lang === 'EN' ? 'Field Agronomy Knowledge' : 'ចំណេះដឹងកសិកម្មជាក់ស្តែង'}
              </button>
            </div>

            <div className="pt-2 border-t border-[#E8E2D5] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultationModal();
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#1B4D3E] text-white text-xs font-semibold py-3 rounded-lg shadow-sm"
              >
                <Calendar className="w-4 h-4 text-[#95D5B2]" />
                <span>{lang === 'EN' ? 'Book Field Agronomist Visit' : 'កក់ការចុះពិនិត្យដីដល់ចម្ការ'}</span>
              </button>
              <div className="flex items-center justify-between text-xs text-[#5C6F64] px-1 pt-1">
                <span>{lang === 'EN' ? 'Language' : 'ភាសា'}:</span>
                <button 
                  onClick={() => setLang(lang === 'EN' ? 'KH' : 'EN')} 
                  className="font-bold text-[#133E2B] underline"
                >
                  {lang === 'EN' ? 'Switch to ខ្មែរ (KH)' : 'Switch to English (EN)'}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
