import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, ArrowRight, Download, UserCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { ADVISORY_GUIDES } from '../data/agriData';
import { AdvisoryGuide } from '../types';

interface FieldAdvisoryHubProps {
  onOpenConsultation: () => void;
  lang: 'EN' | 'KH';
}

export const FieldAdvisoryHub: React.FC<FieldAdvisoryHubProps> = ({
  onOpenConsultation,
  lang,
}) => {
  const [selectedGuide, setSelectedGuide] = useState<AdvisoryGuide | null>(null);

  return (
    <section id="advisory-section" className="py-20 bg-[#F4F1EA] border-t border-[#E8E2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#E3EFE5] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full border border-[#C5DDC5] uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#2D6A4F]" />
              {lang === 'EN' ? 'Agronomy Knowledge & Field Advisory' : 'បណ្ណាល័យចំណេះដឹង និងបច្ចេកទេសកសិកម្ម'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#133E2B] tracking-tight">
              {lang === 'EN' ? 'Science-Backed Field Guides & Protocols' : 'សៀវភៅណែនាំបច្ចេកទេស និងបទពិសោធន៍វិទ្យាសាស្រ្ត'}
            </h2>
            <p className="text-[#526359] text-base">
              {lang === 'EN'
                ? 'Authored by SREMEAS Chamkalue agronomists, soil microbiologists, and irrigation engineers for tropical Southeast Asian soil.'
                : 'ចងក្រងដោយក្រុមអ្នកជំនាញកសិកម្មស្រែមាស សាខាចំការលើ និងវិស្វករប្រព័ន្ធទឹក សម្រាប់ប្រភេទដីនៅកម្ពុជា។'}
            </p>
          </div>

          <button
            id="book-agronomist-hub-btn"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#133E2B] text-white text-xs font-bold px-5 py-3 rounded-xl shadow-sm transition-all"
          >
            <UserCheck className="w-4 h-4 text-[#95D5B2]" />
            <span>{lang === 'EN' ? 'Request On-Site Field Visit' : 'ស្នើសុំការចុះពិនិត្យដល់ចម្ការ'}</span>
          </button>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ADVISORY_GUIDES.map((guide) => (
            <div
              key={guide.id}
              id={`guide-card-${guide.id}`}
              className="bg-white rounded-2xl border border-[#E0D9CB] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#EFECE4] overflow-hidden">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#133E2B]/90 backdrop-blur-md text-[#95D5B2] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {guide.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[#8FA89B]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {guide.publishedDate}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#133E2B] hover:text-[#2D6A4F] transition-colors leading-snug line-clamp-2">
                    {guide.title}
                  </h3>

                  <p className="text-xs text-[#526359] leading-relaxed line-clamp-3">
                    {guide.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="pt-4 border-t border-[#F0EBE1] flex items-center justify-between">
                  <div className="text-xs">
                    <span className="font-bold text-[#133E2B] block">{guide.author}</span>
                    <span className="text-[10px] text-[#63756A]">{guide.authorRole}</span>
                  </div>

                  <button
                    id={`read-guide-btn-${guide.id}`}
                    onClick={() => setSelectedGuide(guide)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1B4D3E] hover:text-[#2D6A4F] transition-colors"
                  >
                    <span>{lang === 'EN' ? 'Read Guide' : 'អានបន្ត'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Seasonal Planting Calendar Quick Box */}
        <div className="mt-12 bg-white rounded-2xl border border-[#E0D9CB] p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="text-xs font-bold text-[#D97736] uppercase tracking-wider">
                {lang === 'EN' ? 'Current Agro-Climate Window' : 'ប្រតិទិនរដូវកាលកសិកម្មបច្ចុប្បន្ន'}
              </div>
              <h4 className="font-heading text-xl font-bold text-[#133E2B]">
                {lang === 'EN' ? 'Late Wet Season Panicle Formation & Dry Season Land Preparation' : 'ដំណាក់កាលបែកកួរស្រូវរដូវវស្សា និងការរៀបចំដីរដូវប្រាំង'}
              </h4>
              <p className="text-xs text-[#526359]">
                {lang === 'EN'
                  ? 'Key focus: Apply bio-stimulant foliar nutrition to boost grain filling while applying biochar and Trichoderma to tree basins before the dry monsoon flushes.'
                  : 'អនុសាសន៍៖ ប្រើប្រាស់ជីបំប៉នស្លឹក និងគ្រាប់ ដើម្បីបង្កើនទម្ងន់ស្រូវ និងដាក់ជីកំប៉ុសជីវកាបូនក្បែរគល់ឈើហូបផ្លែ។'}
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                id="download-calendar-pdf-btn"
                onClick={() => {
                  alert(lang === 'EN' ? 'Downloading 2026 Angkor Green Crop Calendar (PDF)...' : 'កំពុងទាញយកប្រតិទិនដំណាំ ២០២៦ (PDF)...');
                }}
                className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#EFECE4] text-[#133E2B] text-xs font-bold px-4 py-3 rounded-xl border border-[#D5CEC0] transition-colors"
              >
                <Download className="w-4 h-4 text-[#2D6A4F]" />
                <span>{lang === 'EN' ? 'Download 2026 Crop Calendar' : 'ទាញយកប្រតិទិនដំណាំ ២០២៦'}</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Guide Reader Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-2xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E0D9CB] relative my-8 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedGuide(null)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#FAF8F5] text-[#526359] hover:text-[#133E2B] flex items-center justify-center font-bold"
            >
              ✕
            </button>

            <div className="space-y-4">
              <div className="text-xs font-bold text-[#D97736] uppercase tracking-wider">
                {selectedGuide.category} • {selectedGuide.readTime}
              </div>

              <h3 className="font-heading text-2xl font-bold text-[#133E2B]">
                {selectedGuide.title}
              </h3>

              <div className="flex items-center gap-3 text-xs text-[#63756A] pb-3 border-b border-[#F0EBE1]">
                <span className="font-bold text-[#133E2B]">{selectedGuide.author}</span>
                <span>({selectedGuide.authorRole})</span>
                <span>•</span>
                <span>{selectedGuide.publishedDate}</span>
              </div>

              <div className="rounded-xl overflow-hidden aspect-[16/8]">
                <img
                  src={selectedGuide.image}
                  alt={selectedGuide.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#3D4F44] leading-relaxed">
                <p className="font-medium text-[#133E2B] italic">
                  {selectedGuide.excerpt}
                </p>
                {selectedGuide.content.map((p, i) => (
                  <div key={i} className="flex items-start gap-2 bg-[#FAF8F5] p-3 rounded-xl border border-[#EBE5DA]">
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#F0EBE1] flex justify-end gap-2">
                <button
                  onClick={() => setSelectedGuide(null)}
                  className="bg-[#1B4D3E] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-[#133E2B]"
                >
                  {lang === 'EN' ? 'Close Guide' : 'បិទ'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
