import React, { useState } from 'react';
import { X, Calendar, UserCheck, CheckCircle2, Phone, MapPin, Sparkles } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'EN' | 'KH';
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'soil-lab-testing',
    province: 'Battambang',
    preferredDate: '',
    farmType: 'Rice / Paddy',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E0D9CB] relative my-8 animate-in fade-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#FAF8F5] text-[#526359] hover:text-[#133E2B] flex items-center justify-center font-bold"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EBF2EB] text-[#2D6A4F] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#133E2B]">
              {lang === 'EN' ? 'Field Visit Request Scheduled!' : 'បានកក់ការចុះពិនិត្យដោយជោគជ័យ!'}
            </h3>
            <p className="text-xs text-[#526359] leading-relaxed max-w-sm mx-auto">
              {lang === 'EN'
                ? 'Our chief agronomist in your province will confirm the farm visit date and bring mobile soil testing equipment.'
                : 'អ្នកជំនាញកសិកម្មប្រចាំខេត្តរបស់លោកអ្នកនឹងទាក់ទងបញ្ជាក់កាលបរិច្ឆេទ និងនាំយកឧបករណ៍វិភាគដីដល់ចម្ការ។'}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="w-full bg-[#1B4D3E] text-white text-xs font-bold py-3 rounded-xl hover:bg-[#133E2B]"
            >
              {lang === 'EN' ? 'Done' : 'រួចរាល់'}
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97736] uppercase tracking-wider">
                <UserCheck className="w-4 h-4" />
                {lang === 'EN' ? 'On-Farm Agronomist Advisory' : 'សេវាអ្នកជំនាញចុះដល់ចម្ការ'}
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#133E2B]">
                {lang === 'EN' ? 'Book a Field Diagnostic Visit' : 'កក់ការចុះពិនិត្យដី និងដំណាំដល់ចម្ការ'}
              </h3>
              <p className="text-xs text-[#526359]">
                {lang === 'EN'
                  ? 'Includes on-site soil pH/EC/NPK analysis, drone NDVI health mapping, and custom organic fertilizer recipes.'
                  : 'រួមបញ្ចូលការវាស់ pH/NPK ដី ការថតមើលដំណាំដោយដ្រូន និងការផ្តល់រូបមន្តជីសរីរាង្គសមស្រប។'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                  {lang === 'EN' ? 'Your Name / Plantation Name' : 'ឈ្មោះកសិករ ឬចម្ការ'} *
                </label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'EN' ? "e.g., Vannak Heng" : "ឧ. វណ្ណៈ ហេង"}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] focus:outline-none focus:border-[#2D6A4F]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                  {lang === 'EN' ? 'Phone / Telegram Contact' : 'លេខទូរស័ព្ទ / Telegram'} *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+855 12 800 900"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] focus:outline-none focus:border-[#2D6A4F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                    {lang === 'EN' ? 'Province' : 'ខេត្ត'}
                  </label>
                  <select
                    value={form.province}
                    onChange={(e) => setForm({ ...form, province: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] focus:outline-none focus:border-[#2D6A4F]"
                  >
                    <option value="Battambang">Battambang</option>
                    <option value="Kampot">Kampot</option>
                    <option value="Siem Reap">Siem Reap</option>
                    <option value="Kampong Cham">Kampong Cham</option>
                    <option value="Mondulkiri">Mondulkiri</option>
                    <option value="Pursat">Pursat</option>
                    <option value="Takeo">Takeo</option>
                    <option value="Kandal">Kandal</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                    {lang === 'EN' ? 'Primary Crop' : 'ដំណាំចម្បង'}
                  </label>
                  <select
                    value={form.farmType}
                    onChange={(e) => setForm({ ...form, farmType: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] focus:outline-none focus:border-[#2D6A4F]"
                  >
                    <option value="Rice / Paddy">Fragrant Jasmine Rice</option>
                    <option value="Kampot Pepper">Kampot Pepper</option>
                    <option value="Fruit Orchard">Mango / Durian / Dragonfruit</option>
                    <option value="Cashew">Cashew / Highland Crops</option>
                    <option value="Vegetables">Organic Greenhouse Vegetables</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#4A5D52] block mb-1">
                  {lang === 'EN' ? 'Diagnostic Service Needed' : 'ប្រភេទសេវាកម្ម'}
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] focus:outline-none focus:border-[#2D6A4F]"
                >
                  <option value="soil-lab-testing">{lang === 'EN' ? 'Full Soil Lab Test & NPK Profile' : 'វិភាគដី និងកម្រិត NPK ពេញលេញ'}</option>
                  <option value="solar-irrigation">{lang === 'EN' ? 'Solar Drip Irrigation Feasibility Audit' : 'សិក្សាប្រព័ន្ធដំណក់ទឹកសូឡា'}</option>
                  <option value="organic-transition">{lang === 'EN' ? 'Organic Certification & Transition Planning' : 'រៀបចំផែនការប្តូរមកសរីរាង្គ'}</option>
                  <option value="pest-outbreak">{lang === 'EN' ? 'Emergency Biological Pest Outbreak Defense' : 'ដោះស្រាយបញ្ហាសត្វល្អិតរាតត្បាត'}</option>
                </select>
              </div>

              <button
                id="submit-consultation-modal-btn"
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1B4D3E] hover:bg-[#133E2B] text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-md transition-all cursor-pointer mt-2"
              >
                <Calendar className="w-4 h-4 text-[#95D5B2]" />
                <span>{lang === 'EN' ? 'Confirm Appointment Request' : 'បញ្ជាក់ការកក់'}</span>
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
