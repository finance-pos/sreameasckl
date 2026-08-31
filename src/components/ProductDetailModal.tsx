import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  ShoppingBag, 
  Award, 
  Sparkles, 
  Layers, 
  Plus, 
  Minus, 
  HelpCircle,
  FileCheck2
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToInquiryWithQty: (product: Product, quantity: number) => void;
  isInInquiry: boolean;
  lang: 'EN' | 'KH';
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToInquiryWithQty,
  isInInquiry,
  lang,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedPackaging, setSelectedPackaging] = useState<string>(
    product ? product.packagingSizes[0] : ''
  );

  if (!product) return null;

  const handleAdd = () => {
    onAddToInquiryWithQty(product, quantity);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl border border-[#E0D9CB] relative my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          id="close-product-detail-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#526359] hover:text-[#133E2B] flex items-center justify-center shadow-md font-bold transition-all hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column: Product Photo & Certifications */}
          <div className="md:col-span-5 bg-[#FAF8F5] p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E0D9CB]">
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden aspect-square bg-[#EFECE4] shadow-xs border border-[#E0D9CB]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-[#133E2B] text-[#95D5B2] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Verified Badges */}
              <div className="space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#133E2B]">
                  {lang === 'EN' ? 'Accreditations & Compliance' : 'ស្តង់ដារគុណភាព និងការទទួលស្គាល់'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.certifications.map((cert, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1 text-[10px] font-bold bg-[#EBF2EB] text-[#2D6A4F] px-2 py-1 rounded-md border border-[#C6DFC6]">
                      <ShieldCheck className="w-3 h-3 text-[#2D6A4F]" />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Packaging options */}
            <div className="pt-4 border-t border-[#E8E2D5] space-y-1.5">
              <div className="text-[10px] uppercase font-bold text-[#8FA89B]">
                {lang === 'EN' ? 'Available Unit Sizes' : 'ទំហំកញ្ចប់'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.packagingSizes.map((size, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPackaging(size)}
                    className={`text-xs px-2.5 py-1 rounded-md font-semibold border transition-all ${
                      selectedPackaging === size
                        ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                        : 'bg-white text-[#4A5D52] border-[#D5CEC0] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Full Technical Dossier & Actions */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-5">
              {/* Category and Title */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#D97736] uppercase tracking-wider">
                    {product.categoryLabel}
                  </span>
                  <span className="text-xs font-bold text-[#2D6A4F] bg-[#EBF2EB] px-2 py-0.5 rounded">
                    {product.inStock ? (lang === 'EN' ? 'In Stock (Phnom Penh Hub)' : 'មានក្នុងស្តុក') : 'Pre-order'}
                  </span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#133E2B] mt-1">
                  {product.name}
                </h3>
                {product.khmerName && (
                  <div className="text-xs text-[#5C6F64] font-semibold">{product.khmerName}</div>
                )}
                <p className="text-xs text-[#526359] italic mt-1 font-medium">
                  "{product.tagline}"
                </p>
              </div>

              {/* Full Description */}
              <div className="text-xs sm:text-sm text-[#4A5D52] leading-relaxed">
                {product.fullDetails}
              </div>

              {/* Active Ingredients Block */}
              <div className="space-y-2 bg-[#FAF8F5] p-3.5 rounded-xl border border-[#EBE5DA]">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#133E2B] flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#2D6A4F]" />
                  {lang === 'EN' ? 'Active Biological Ingredients:' : 'សមាសធាតុសកម្មជីវសាស្រ្ត:'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {product.activeIngredients.map((ing, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-[#2D3A31] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F]" />
                      <span>{ing}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Application Dosage & Timing */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#133E2B]">
                  {lang === 'EN' ? 'Recommended Field Application & Dosage:' : 'កម្រិតប្រើប្រាស់ និងរបៀបប្រើ:'}
                </div>
                <div className="text-xs font-semibold text-[#1B4D3E] bg-[#EBF2EB] p-2.5 rounded-lg border border-[#C5DDC5]">
                  {product.dosage}
                </div>
              </div>

              {/* Suitable Crops */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-[#63756A]">
                  {lang === 'EN' ? 'Compatible Crops:' : 'ដំណាំស័ក្តិសម:'}
                </span>
                {product.suitableCrops.map((crop, idx) => (
                  <span key={idx} className="text-[10px] font-bold bg-[#FAF8F5] text-[#133E2B] px-2 py-0.5 rounded border border-[#E0D9CB]">
                    {crop}
                  </span>
                ))}
              </div>

            </div>

            {/* Bottom Actions: Quantity Selector & Add to Inquiry */}
            <div className="pt-4 border-t border-[#F0EBE1] flex items-center justify-between gap-4">
              {/* Quantity */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#63756A] hidden sm:inline">
                  {lang === 'EN' ? 'Units:' : 'ចំនួន:'}
                </span>
                <div className="flex items-center border border-[#D5CEC0] rounded-xl bg-[#FAF8F5] p-0.5">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 text-[#526359] hover:text-[#133E2B] rounded-lg hover:bg-white"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-[#133E2B]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 text-[#526359] hover:text-[#133E2B] rounded-lg hover:bg-white"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Add Button */}
              <button
                id="modal-add-to-inquiry-btn"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1B4D3E] hover:bg-[#133E2B] text-white text-xs sm:text-sm font-bold py-3 px-4 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#95D5B2]" />
                <span>
                  {isInInquiry 
                    ? (lang === 'EN' ? 'Update Quantity in Inquiry' : 'កែប្រែចំនួនក្នុងបញ្ជី') 
                    : (lang === 'EN' ? 'Add to Solution Quote Basket' : 'បញ្ចូលទៅក្នុងបញ្ជីស្នើសុំតម្លៃ')}
                </span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
