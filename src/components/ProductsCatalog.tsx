import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  ShoppingBag, 
  Sparkles, 
  Check, 
  Eye, 
  Star, 
  Leaf, 
  ShieldCheck, 
  Layers, 
  ArrowUpRight 
} from 'lucide-react';
import { PRODUCTS_CATALOG } from '../data/agriData';
import { Product, ProductCategory } from '../types';

interface ProductsCatalogProps {
  onSelectProduct: (product: Product) => void;
  onAddToInquiry: (product: Product) => void;
  inquiryProductIds: string[];
  lang: 'EN' | 'KH';
}

export const ProductsCatalog: React.FC<ProductsCatalogProps> = ({
  onSelectProduct,
  onAddToInquiry,
  inquiryProductIds,
  lang,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCropFilter, setSelectedCropFilter] = useState<string>('all');
  const [selectedCertFilter, setSelectedCertFilter] = useState<string>('all');

  const categories: { id: ProductCategory; label: string; khmer: string }[] = [
    { id: 'all', label: 'All Offerings', khmer: 'ទាំងអស់' },
    { id: 'bio-fertilizers', label: 'Bio-Stimulants', khmer: 'ជីបំប៉នជីវសាស្រ្ត' },
    { id: 'soil-conditioners', label: 'Soil Conditioners', khmer: 'ជីកែលម្អដី' },
    { id: 'organic-protection', label: 'Organic Protection', khmer: 'ថ្នាំការពារធម្មជាតិ' },
    { id: 'smart-irrigation', label: 'Solar & Drip Kits', khmer: 'ប្រព័ន្ធដំណក់ទឹកសូឡា' },
    { id: 'certified-seeds', label: 'Certified Seeds', khmer: 'ពូជដំណាំសរីរាង្គ' },
    { id: 'organic-harvest', label: 'Organic Harvest', khmer: 'កសិផលសរីរាង្គ' },
  ];

  const cropOptions = [
    { id: 'all', label: 'All Crops' },
    { id: 'Rice', label: '🌾 Jasmine Rice' },
    { id: 'Pepper', label: '🌿 Kampot Pepper' },
    { id: 'Mango', label: '🥭 Mango / Orchard' },
    { id: 'Vegetables', label: '🥬 Greens & Melons' },
    { id: 'Cashew', label: '🌰 Cashew' },
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS_CATALOG.filter((product) => {
      // Category check
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Search check
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesKhmer = product.khmerName?.toLowerCase().includes(q) || false;
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesActive = product.activeIngredients.some(i => i.toLowerCase().includes(q));
        if (!matchesName && !matchesKhmer && !matchesDesc && !matchesActive) {
          return false;
        }
      }
      // Crop filter check
      if (selectedCropFilter !== 'all') {
        const matchesCrop = product.suitableCrops.some(c => 
          c.toLowerCase().includes(selectedCropFilter.toLowerCase())
        );
        if (!matchesCrop) return false;
      }
      // Certification check
      if (selectedCertFilter !== 'all') {
        const matchesCert = product.certifications.includes(selectedCertFilter as any);
        if (!matchesCert) return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery, selectedCropFilter, selectedCertFilter]);

  return (
    <section id="products-section" className="py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#EBF2EB] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full border border-[#C6DFC6] uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5 text-[#2D6A4F]" />
              {lang === 'EN' ? 'Certified Organic Product Catalog' : 'កាតាឡុកផលិតផលសរីរាង្គកម្រិតខ្ពស់'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#133E2B] tracking-tight">
              {lang === 'EN' ? 'High-Performance Organic & Bio-Inputs' : 'ផលិតផលសរីរាង្គ និងបច្ចេកវិទ្យាកសិកម្មស្តង់ដារ'}
            </h2>
            <p className="text-[#526359] text-sm sm:text-base">
              {lang === 'EN'
                ? 'Every formulation is rigorously lab-certified, non-toxic, and tested across Cambodian tropical agro-climatic zones.'
                : 'ផលិតផលនីមួយៗឆ្លងកាត់ការពិសោធន៍ច្បាស់លាស់ គ្មានជាតិគីមីពុល និងមានប្រសិទ្ធភាពខ្ពស់។'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#526359] font-medium">
              {lang === 'EN' ? 'Showing' : 'បង្ហាញ'} <strong className="text-[#133E2B] font-bold">{filteredProducts.length}</strong> {lang === 'EN' ? 'certified products' : 'មុខទំនិញ'}
            </span>
          </div>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E0D9CB] shadow-sm mb-10 space-y-4">
          
          {/* Top Row: Search & Crop Filter */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="sm:col-span-6 relative">
              <Search className="w-4 h-4 text-[#8FA89B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="product-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'EN' ? "Search bio-fertilizers, neem, humates, seeds..." : "ស្វែងរកជី ថ្នាំស្តៅ គ្រាប់ពូជ..."}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] text-sm text-[#133E2B] placeholder-[#8FA89B] focus:outline-none focus:border-[#2D6A4F] focus:ring-1 focus:ring-[#2D6A4F] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#8FA89B] hover:text-[#133E2B]"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Crop Selector */}
            <div className="sm:col-span-3">
              <select
                id="filter-by-crop-dropdown"
                value={selectedCropFilter}
                onChange={(e) => setSelectedCropFilter(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#133E2B] focus:outline-none focus:border-[#2D6A4F]"
              >
                {cropOptions.map(crop => (
                  <option key={crop.id} value={crop.id}>{crop.label}</option>
                ))}
              </select>
            </div>

            {/* Certification Selector */}
            <div className="sm:col-span-3">
              <select
                id="filter-by-cert-dropdown"
                value={selectedCertFilter}
                onChange={(e) => setSelectedCertFilter(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] text-xs sm:text-sm font-semibold text-[#133E2B] focus:outline-none focus:border-[#2D6A4F]"
              >
                <option value="all">{lang === 'EN' ? 'All Certifications' : 'គ្រប់ស្តង់ដារទទួលស្គាល់'}</option>
                <option value="USDA Organic">USDA Organic</option>
                <option value="EU Organic">EU Organic</option>
                <option value="ECOCERT">ECOCERT</option>
                <option value="CamGAP">CamGAP (Cambodia)</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`cat-filter-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B4D3E] text-white shadow-xs'
                      : 'bg-[#F4F1EA] text-[#4A5D52] hover:bg-[#EAE4D7] hover:text-[#133E2B]'
                  }`}
                >
                  {lang === 'EN' ? cat.label : cat.khmer}
                </button>
              );
            })}
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E0D9CB] p-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#FAF8F5] flex items-center justify-center mx-auto text-[#8FA89B]">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#133E2B]">
              {lang === 'EN' ? 'No organic products match your criteria' : 'មិនមានផលិតផលត្រូវនឹងការស្វែងរកនេះទេ'}
            </h3>
            <p className="text-xs text-[#63756A] max-w-sm mx-auto">
              {lang === 'EN' 
                ? 'Try adjusting your search query, crop filter, or category selection.' 
                : 'សូមព្យាយាមផ្លាស់ប្តូរពាក្យស្វែងរក ឬប្រភេទដំណាំ។'}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setSelectedCropFilter('all');
                setSelectedCertFilter('all');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4D3E] underline hover:text-[#2D6A4F]"
            >
              {lang === 'EN' ? 'Reset All Filters' : 'កំណត់តម្រងឡើងវិញ'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isAdded = inquiryProductIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  className="bg-white rounded-2xl border border-[#E0D9CB] hover:border-[#1B4D3E]/40 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Area with Badges */}
                    <div className="relative aspect-[4/3] bg-[#EFECE4] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      
                      {/* Badge Top Left */}
                      {product.badge && (
                        <span className="absolute top-3 left-3 bg-[#133E2B]/90 backdrop-blur-md text-[#95D5B2] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow-xs">
                          {product.badge}
                        </span>
                      )}

                      {/* Quick View Button on Hover */}
                      <button
                        id={`quick-view-btn-${product.id}`}
                        onClick={() => onSelectProduct(product)}
                        className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md hover:bg-white text-[#133E2B] p-2 rounded-xl shadow-md transition-transform hover:scale-110"
                        title="View Technical Dossier"
                      >
                        <Eye className="w-4 h-4 text-[#1B4D3E]" />
                      </button>
                    </div>

                    {/* Content Body */}
                    <div className="p-5 space-y-3">
                      
                      {/* Category and Rating */}
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#D97736] uppercase tracking-wider text-[10px]">
                          {product.categoryLabel}
                        </span>
                        <div className="flex items-center gap-1 text-[#4A5D52] font-semibold text-[11px]">
                          <Star className="w-3.5 h-3.5 fill-[#E9A84A] text-[#E9A84A]" />
                          <span>{product.rating}</span>
                          <span className="text-[#8FA89B]">({product.reviewsCount})</span>
                        </div>
                      </div>

                      {/* Title */}
                      <div>
                        <h3 
                          onClick={() => onSelectProduct(product)}
                          className="font-heading font-bold text-base text-[#133E2B] hover:text-[#2D6A4F] transition-colors line-clamp-1 cursor-pointer"
                        >
                          {product.name}
                        </h3>
                        {product.khmerName && (
                          <div className="text-[11px] text-[#5C6F64] font-medium line-clamp-1">
                            {product.khmerName}
                          </div>
                        )}
                      </div>

                      {/* Tagline / Excerpt */}
                      <p className="text-xs text-[#526359] line-clamp-2 leading-relaxed font-normal">
                        {product.tagline}
                      </p>

                      {/* Active Ingredients Micro-chips */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {product.activeIngredients.slice(0, 2).map((ing, i) => (
                          <span key={i} className="text-[10px] font-medium bg-[#FAF8F5] text-[#4A5D52] px-2 py-0.5 rounded border border-[#EBE5DA] truncate max-w-full">
                            {ing}
                          </span>
                        ))}
                      </div>

                      {/* Certifications Row */}
                      <div className="flex flex-wrap items-center gap-1 pt-1">
                        {product.certifications.slice(0, 3).map((cert, i) => (
                          <span key={i} className="inline-flex items-center gap-1 text-[9px] font-bold bg-[#EBF2EB] text-[#2D6A4F] px-1.5 py-0.5 rounded">
                            <ShieldCheck className="w-2.5 h-2.5" />
                            {cert}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* Card Bottom / Action Row */}
                  <div className="p-5 pt-0">
                    <div className="pt-3 border-t border-[#F0EBE1] flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#8FA89B] block">
                          {lang === 'EN' ? 'Packaging' : 'ទំហំវេចខ្ចប់'}
                        </span>
                        <span className="text-xs font-bold text-[#133E2B]">
                          {product.packagingSizes[0]}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          id={`inquire-btn-${product.id}`}
                          onClick={() => onAddToInquiry(product)}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isAdded
                              ? 'bg-[#2D6A4F] text-white'
                              : 'bg-[#1B4D3E] hover:bg-[#133E2B] text-white shadow-xs'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>{lang === 'EN' ? 'In List' : 'បានបញ្ចូល'}</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5 text-[#95D5B2]" />
                              <span>{lang === 'EN' ? 'Inquire' : 'ស្នើសុំ'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
