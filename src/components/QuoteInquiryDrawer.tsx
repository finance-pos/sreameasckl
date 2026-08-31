import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  Send, 
  CheckCircle2, 
  ShoppingBag, 
  Phone, 
  MapPin, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Product } from '../types';

interface QuoteInquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  inquiryItems: { product: Product; quantity: number }[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearAll: () => void;
  lang: 'EN' | 'KH';
}

export const QuoteInquiryDrawer: React.FC<QuoteInquiryDrawerProps> = ({
  isOpen,
  onClose,
  inquiryItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
  lang,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    province: 'Battambang',
    farmHectares: '3.0',
    cropType: 'Jasmine Rice',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClearAll();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF8F5] border-l border-[#E0D9CB] shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 bg-white border-b border-[#E8E2D5] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#EBF2EB] text-[#1B4D3E] flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-[#133E2B]">
                  {lang === 'EN' ? 'Solution & Quote Request' : 'បញ្ជីស្នើសុំតម្លៃ និងការពិគ្រោះ'}
                </h3>
                <span className="text-[11px] text-[#63756A]">
                  {inquiryItems.length} {lang === 'EN' ? 'products selected' : 'មុខទំនិញ'}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#FAF8F5] text-[#526359] hover:text-[#133E2B] flex items-center justify-center font-bold"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EBF2EB] text-[#2D6A4F] flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-heading text-xl font-bold text-[#133E2B]">
                  {lang === 'EN' ? 'Inquiry Submitted Successfully!' : 'បានផ្ញើសំណើដោយជោគជ័យ!'}
                </h4>
                <p className="text-xs text-[#526359] leading-relaxed max-w-xs mx-auto">
                  {lang === 'EN'
                    ? 'Our regional agronomist will contact you via Telegram/Phone within 2 hours with customized bulk pricing and application protocols.'
                    : 'អ្នកជំនាញកសិកម្មប្រចាំតំបន់នឹងទាក់ទងមកលោកអ្នកតាមទូរស័ព្ទ ឬ Telegram ក្នុងរយៈពេល ២ ម៉ោង។'}
                </p>
                <div className="p-4 bg-white rounded-xl border border-[#E0D9CB] text-xs text-left space-y-1">
                  <div><strong>Customer:</strong> {formData.fullName || 'Farmer Partner'}</div>
                  <div><strong>Phone:</strong> {formData.phone || '+855 12 ...'}</div>
                  <div><strong>Province:</strong> {formData.province}</div>
                  <div><strong>Farm Size:</strong> {formData.farmHectares} Ha</div>
                </div>
                <button
                  onClick={handleReset}
                  className="w-full bg-[#1B4D3E] text-white text-xs font-bold py-3 rounded-xl hover:bg-[#133E2B] transition-colors"
                >
                  {lang === 'EN' ? 'Close & Return to Catalog' : 'បិទ និងត្រឡប់ទៅទំព័រដើម'}
                </button>
              </div>
            ) : (
              <>
                {/* Selected Products List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#133E2B]">
                    <span>{lang === 'EN' ? 'Selected Products' : 'មុខទំនិញក្នុងបញ្ជី'}</span>
                    {inquiryItems.length > 0 && (
                      <button
                        onClick={onClearAll}
                        className="text-[11px] font-semibold text-[#A45A2A] hover:underline"
                      >
                        {lang === 'EN' ? 'Clear List' : 'លុបទាំងអស់'}
                      </button>
                    )}
                  </div>

                  {inquiryItems.length === 0 ? (
                    <div className="text-center py-8 bg-white rounded-2xl border border-dashed border-[#D5CEC0] p-6 space-y-2">
                      <ShoppingBag className="w-8 h-8 text-[#8FA89B] mx-auto" />
                      <div className="text-xs font-bold text-[#133E2B]">
                        {lang === 'EN' ? 'Your inquiry list is empty' : 'មិនទាន់មានទំនិញក្នុងបញ្ជីនៅឡើយ'}
                      </div>
                      <p className="text-[11px] text-[#63756A]">
                        {lang === 'EN' ? 'Browse the catalog or use the Crop Calculator to add items.' : 'សូមជ្រើសរើសជីសរីរាង្គ ឬកញ្ចប់ដំណោះស្រាយពីកាតាឡុក។'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {inquiryItems.map(({ product, quantity }) => (
                        <div
                          key={product.id}
                          className="bg-white p-3 rounded-xl border border-[#E0D9CB] flex items-center justify-between gap-3 shadow-xs"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover bg-[#EFECE4]"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-[#133E2B] truncate">{product.name}</h4>
                            <span className="text-[10px] text-[#5C6F64]">{product.categoryLabel}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="flex items-center border border-[#D5CEC0] rounded-lg bg-[#FAF8F5] p-0.5">
                              <button
                                onClick={() => onUpdateQuantity(product.id, Math.max(1, quantity - 1))}
                                className="p-1 text-[#526359] hover:text-[#133E2B]"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-[#133E2B]">{quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                                className="p-1 text-[#526359] hover:text-[#133E2B]"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => onRemoveItem(product.id)}
                              className="text-[#8FA89B] hover:text-[#E78B8B] p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Farmer Contact & Location Form */}
                <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-[#E8E2D5]">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#133E2B]">
                    {lang === 'EN' ? 'Farm & Contact Details' : 'ព័ត៌មានកសិដ្ឋាន និងទំនាក់ទំនង'}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                        {lang === 'EN' ? 'Full Name / Agribusiness' : 'ឈ្មោះកសិករ ឬសហគ្រាស'} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={lang === 'EN' ? "e.g., Sokha Meas" : "ឧ. សុខា មាស"}
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#D5CEC0] bg-white focus:outline-none focus:border-[#2D6A4F]"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                        {lang === 'EN' ? 'Phone Number / Telegram' : 'លេខទូរស័ព្ទ / Telegram'} *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+855 12 345 678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#D5CEC0] bg-white focus:outline-none focus:border-[#2D6A4F]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                          {lang === 'EN' ? 'Province' : 'ខេត្ត'}
                        </label>
                        <select
                          value={formData.province}
                          onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                          className="w-full px-2 py-2 text-xs rounded-xl border border-[#D5CEC0] bg-white focus:outline-none focus:border-[#2D6A4F]"
                        >
                          <option value="Battambang">Battambang</option>
                          <option value="Kampot">Kampot</option>
                          <option value="Siem Reap">Siem Reap</option>
                          <option value="Kampong Cham">Kampong Cham</option>
                          <option value="Mondulkiri">Mondulkiri</option>
                          <option value="Phnom Penh">Phnom Penh</option>
                          <option value="Kandal">Kandal</option>
                          <option value="Pursat">Pursat</option>
                          <option value="Takeo">Takeo</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                          {lang === 'EN' ? 'Farm Size (Ha)' : 'ទំហំដី (ហ.ត)'}
                        </label>
                        <input
                          type="text"
                          value={formData.farmHectares}
                          onChange={(e) => setFormData({ ...formData, farmHectares: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-[#D5CEC0] bg-white focus:outline-none focus:border-[#2D6A4F]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                        {lang === 'EN' ? 'Specific Requirements / Notes' : 'សំណើបន្ថែម'}
                      </label>
                      <textarea
                        rows={2}
                        placeholder={lang === 'EN' ? "e.g., Need rapid delivery for upcoming planting season..." : "ចំណាំ..."}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#D5CEC0] bg-white focus:outline-none focus:border-[#2D6A4F]"
                      />
                    </div>
                  </div>

                  <button
                    id="submit-inquiry-request-btn"
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#1B4D3E] hover:bg-[#133E2B] text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-md transition-all cursor-pointer mt-4"
                  >
                    <Send className="w-4 h-4 text-[#95D5B2]" />
                    <span>{lang === 'EN' ? 'Submit Official Quote Request' : 'ផ្ញើសំណើសុំតម្លៃផ្លូវការ'}</span>
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Footer note */}
          <div className="p-4 bg-[#EFECE4] text-center text-[10px] text-[#5C6F64] border-t border-[#E0D9CB]">
            SREMEAS (Chamkalue Branch) Agri-Solutions Cambodia • Agronomist Hotline: +855 12 800 900
          </div>

        </div>
      </div>
    </div>
  );
};
