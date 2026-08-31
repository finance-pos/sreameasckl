import React, { useState } from 'react';
import { 
  Sprout, 
  ShieldCheck, 
  Droplets, 
  Trees, 
  Activity, 
  CheckCircle, 
  ArrowRight, 
  FileText, 
  Sparkles 
} from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/agriData';
import { SolutionPillar } from '../types';

interface SolutionsSectionProps {
  onSelectSolutionForInquiry: (solution: SolutionPillar) => void;
  onFilterProductsByCategory: (categoryKey: string) => void;
  lang: 'EN' | 'KH';
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  onSelectSolutionForInquiry,
  onFilterProductsByCategory,
  lang,
}) => {
  const [activeTabId, setActiveTabId] = useState<string>(SOLUTION_PILLARS[0].id);

  const activeSolution = SOLUTION_PILLARS.find(s => s.id === activeTabId) || SOLUTION_PILLARS[0];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Sprout': return <Sprout className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      case 'Droplets': return <Droplets className="w-5 h-5" />;
      case 'Trees': return <Trees className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      default: return <Sprout className="w-5 h-5" />;
    }
  };

  return (
    <section id="solutions-section" className="py-20 bg-[#F4F1EA] border-t border-b border-[#E8E2D5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 bg-[#E3EFE5] text-[#1B4D3E] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#C5DDC5]">
            <Sparkles className="w-3.5 h-3.5 text-[#D97736]" />
            {lang === 'EN' ? 'Holistic Agricultural Systems' : 'ប្រព័ន្ធកសិកម្មចីរភាពគ្រប់ជ្រុងជ្រោយ'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#133E2B] tracking-tight">
            {lang === 'EN' ? 'Sustainable Solutions for Resilient Farming' : 'ដំណោះស្រាយកសិកម្មចីរភាព សម្រាប់កសិកម្មធន់ និងមានប្រសិទ្ធភាព'}
          </h2>
          <p className="text-[#526359] text-base sm:text-lg leading-relaxed">
            {lang === 'EN' 
              ? 'Our integrated methodology transitions commercial plantations and family smallholders into high-yielding, certified organic, and climate-resilient operations.'
              : 'ការរួមបញ្ចូលបច្ចេកវិទ្យាជីវសាស្រ្ត ប្រព័ន្ធស្រោចស្រព និងការវិភាគដីច្បាស់លាស់ ដើម្បីបង្កើនទិន្នផល និងកាត់បន្ថយការចំណាយ។'}
          </p>
        </div>

        {/* Horizontal Navigation Pills for 5 Solutions */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none justify-start lg:justify-center">
          {SOLUTION_PILLARS.map((solution) => {
            const isActive = solution.id === activeTabId;
            return (
              <button
                key={solution.id}
                id={`solution-tab-${solution.id}`}
                onClick={() => setActiveTabId(solution.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#1B4D3E] text-white border-[#1B4D3E] shadow-md'
                    : 'bg-white text-[#4A5D52] border-[#E0D9CB] hover:bg-[#FAF8F5] hover:text-[#133E2B]'
                }`}
              >
                <span className={isActive ? 'text-[#95D5B2]' : 'text-[#52796F]'}>
                  {getIcon(solution.iconName)}
                </span>
                <span>{lang === 'EN' ? solution.title.split('&')[0] : (solution.khmerTitle || solution.title)}</span>
              </button>
            );
          })}
        </div>

        {/* Active Solution Deep Dive Bento Card */}
        <div className="bg-white rounded-3xl border border-[#E0D9CB] shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: Narrative, Features & Specs */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-8 flex flex-col justify-between">
              <div className="space-y-6">
                
                {/* Header of Active Pillar */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#D97736] tracking-wider uppercase">
                    {getIcon(activeSolution.iconName)}
                    <span>{lang === 'EN' ? 'Angkor Green Technology Protocol' : 'រូបមន្តបច្ចេកវិទ្យា អាងគរ ហ្គ្រីន'}</span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#133E2B]">
                    {lang === 'EN' ? activeSolution.title : (activeSolution.khmerTitle || activeSolution.title)}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5D52] italic font-medium">
                    "{activeSolution.tagline}"
                  </p>
                  <p className="text-sm text-[#5C6F64] leading-relaxed">
                    {activeSolution.description}
                  </p>
                </div>

                {/* Key Benefits Checklist */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#133E2B]">
                    {lang === 'EN' ? 'Agronomic Advantages & Field Proof:' : 'អត្ថប្រយោជន៍ចម្បងជាក់ស្តែង:'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeSolution.keyBenefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#2D3A31] bg-[#FAF8F5] p-2.5 rounded-lg border border-[#EBE5DA]">
                        <CheckCircle className="w-4 h-4 text-[#2D6A4F] shrink-0 mt-0.5" />
                        <span className="font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Specifications Table */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#133E2B]">
                    {lang === 'EN' ? 'Technical Specifications & Standards:' : 'លក្ខណៈបច្ចេកទេស និងស្តង់ដារ:'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeSolution.technicalSpecs.map((spec, idx) => (
                      <div key={idx} className="bg-[#FAF8F5] p-3 rounded-lg border border-[#EBE5DA]">
                        <div className="text-[10px] uppercase font-bold text-[#728479]">{spec.label}</div>
                        <div className="text-xs font-bold text-[#133E2B] mt-0.5">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Supported Crops Tags */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2">
                  <span className="text-xs font-bold text-[#526359] mr-1">
                    {lang === 'EN' ? 'Optimized for:' : 'ស័ក្តិសមសម្រាប់:'}
                  </span>
                  {activeSolution.cropsSupported.map((crop, idx) => (
                    <span key={idx} className="text-[11px] font-semibold bg-[#EBF2EB] text-[#1B4D3E] px-2.5 py-1 rounded-md border border-[#CDE1CD]">
                      {crop}
                    </span>
                  ))}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-[#E8E2D5] flex flex-wrap items-center gap-3">
                <button
                  id={`inquire-solution-${activeSolution.id}`}
                  onClick={() => onSelectSolutionForInquiry(activeSolution)}
                  className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#133E2B] text-white text-xs font-bold px-5 py-3 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <span>{lang === 'EN' ? 'Request Solution Package Quote' : 'ស្នើសុំតម្លៃកញ្ចប់ដំណោះស្រាយនេះ'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#95D5B2]" />
                </button>

                <button
                  id="browse-matching-products-btn"
                  onClick={() => {
                    const el = document.getElementById('products-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#FAF8F5] hover:bg-[#EFECE4] text-[#133E2B] text-xs font-bold px-4 py-3 rounded-xl border border-[#D5CEC0] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-[#D97736]" />
                  <span>{lang === 'EN' ? 'View Certified Organic Products' : 'មើលផលិតផលសរីរាង្គពាក់ព័ន្ធ'}</span>
                </button>
              </div>
            </div>

            {/* Right: High-impact Visual & Metric Banner */}
            <div className="lg:col-span-5 relative bg-[#133E2B] min-h-[380px] lg:min-h-full flex flex-col justify-between overflow-hidden">
              <img
                src={activeSolution.heroImage}
                alt={activeSolution.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#112A1E] via-[#112A1E]/60 to-transparent" />

              <div className="relative z-10 p-6 sm:p-8 flex justify-end">
                <span className="bg-[#FAF8F5]/90 backdrop-blur-md text-[#133E2B] text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm border border-white">
                  {lang === 'EN' ? 'Field Verified by Angkor Green' : 'ឆ្លងកាត់ការពិសោធន៍ជាក់ស្តែង'}
                </span>
              </div>

              {/* Bottom Big Impact Metric Box */}
              <div className="relative z-10 p-6 sm:p-8">
                <div className="bg-[#1A4333]/90 backdrop-blur-md border border-[#2D6A4F] p-6 rounded-2xl text-white shadow-xl space-y-2">
                  <div className="text-[11px] font-bold text-[#95D5B2] uppercase tracking-wider">
                    {lang === 'EN' ? 'Proven Field Impact' : 'លទ្ធផលជាក់ស្តែងតាមចម្ការ'}
                  </div>
                  <div className="font-heading text-4xl sm:text-5xl font-black text-white tracking-tight text-[#FAF8F5]">
                    {activeSolution.impactMetric.value}
                  </div>
                  <div className="text-xs text-[#C5DDC5] font-medium leading-normal">
                    {activeSolution.impactMetric.label}
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
