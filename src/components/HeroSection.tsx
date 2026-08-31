import React from 'react';
import { Sprout, ArrowRight, ShieldCheck, Droplets, Award, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreSolutions: () => void;
  onOpenCalculator: () => void;
  onOpenConsultation: () => void;
  lang: 'EN' | 'KH';
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreSolutions,
  onOpenCalculator,
  onOpenConsultation,
  lang,
}) => {
  return (
    <section id="hero-banner" className="relative overflow-hidden bg-[#FAF8F5] pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Subtle Background Organic Glows */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-[#E3EFE5] opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-[#FCEEE3] opacity-60 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Narrative & Actions */}
          <div className="lg:col-span-7 space-y-7">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2.5 bg-[#EBF2EB] border border-[#C6DFC6] px-3.5 py-1.5 rounded-full shadow-xs">
              <span className="flex h-2 w-2 rounded-full bg-[#2D6A4F] animate-pulse" />
              <span className="text-xs font-bold text-[#1B4D3E] tracking-wide uppercase">
                {lang === 'EN' ? 'Regenerative Agriculture in Southeast Asia' : 'កសិកម្មបង្កើតផលឡើងវិញប្រកបដោយចីរភាព'}
              </span>
              <span className="text-[#8FA89B] text-xs">|</span>
              <span className="text-xs font-semibold text-[#52796F] flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-[#D97736]" />
                {lang === 'EN' ? '100% Certified Organic Inputs' : 'ជីសរីរាង្គកម្រិតស្តង់ដារអន្តរជាតិ'}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-[#133E2B] leading-[1.12]">
                {lang === 'EN' ? (
                  <>
                    Restoring Cambodia’s Soil, <br />
                    <span className="italic font-normal text-[#2D6A4F]">Empowering</span> Every Harvest.
                  </>
                ) : (
                  <>
                    ស្តារជីជាតិដីកម្ពុជាឡើងវិញ <br />
                    <span className="italic font-normal text-[#2D6A4F]">បង្កើនទិន្នផល</span> ប្រកបដោយចីរភាព
                  </>
                )}
              </h1>
              <p className="text-base sm:text-lg text-[#4A5D52] max-w-2xl leading-relaxed font-normal">
                {lang === 'EN' 
                  ? 'We equip farmers and modern agribusinesses with high-potency biological bio-stimulants, residue-free botanical crop protection, precision solar drip irrigation, and verified organic heirloom seeds.'
                  : 'យើងផ្តល់ជូនកសិករ និងសហគ្រាសកសិកម្មនូវជីជីវសាស្រ្តធម្មជាតិ ថ្នាំការពារដំណាំគ្មានជាតិគីមី ប្រព័ន្ធដំណក់ទឹកសូឡា និងពូជដំណាំសរីរាង្គសុទ្ធ ដើម្បីបង្កើនប្រាក់ចំណេញ និងការពារបរិស្ថាន។'}
              </p>
            </div>

            {/* Quick Feature Pillars Checkpoints */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-[#E8E2D5] shadow-xs">
                <ShieldCheck className="w-5 h-5 text-[#2D6A4F] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#133E2B]">{lang === 'EN' ? 'Zero Toxic Residue' : 'គ្មានជាតិគីមីពុល'}</h4>
                  <p className="text-[11px] text-[#63756A]">{lang === 'EN' ? 'EU & USDA MRL = 0.00 ppm' : 'ស្របតាមស្តង់ដារនាំចេញ'}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-[#E8E2D5] shadow-xs">
                <Droplets className="w-5 h-5 text-[#2D6A4F] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#133E2B]">{lang === 'EN' ? '60% Water Saved' : 'សន្សំទឹកបាន ៦០%'}</h4>
                  <p className="text-[11px] text-[#63756A]">{lang === 'EN' ? 'Zero-fuel solar drip kits' : 'ប្រព័ន្ធដំណក់ទឹកសូឡា'}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-[#E8E2D5] shadow-xs">
                <Sprout className="w-5 h-5 text-[#D97736] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#133E2B]">{lang === 'EN' ? '+35% Yield Boost' : 'ទិន្នផលកើន ៣៥%'}</h4>
                  <p className="text-[11px] text-[#63756A]">{lang === 'EN' ? 'Proven across 48,000+ Ha' : 'លើផ្ទៃដីជាង ៤៨,០០០ ហ.ត'}</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                id="hero-explore-solutions-btn"
                onClick={onExploreSolutions}
                className="inline-flex items-center justify-center gap-2.5 bg-[#1B4D3E] hover:bg-[#133E2B] text-white font-semibold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all text-sm group"
              >
                <span>{lang === 'EN' ? 'Explore Sustainable Solutions' : 'ស្វែងយល់ដំណោះស្រាយកសិកម្ម'}</span>
                <ArrowRight className="w-4 h-4 text-[#95D5B2] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-calculate-roi-btn"
                onClick={onOpenCalculator}
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] hover:bg-[#EFECE4] text-[#133E2B] font-semibold px-5 py-3.5 rounded-xl border border-[#D5CEC0] shadow-xs transition-colors text-sm"
              >
                <span className="w-2 h-2 rounded-full bg-[#D97736]" />
                <span>{lang === 'EN' ? 'Calculate Farm ROI & Organic Protocol' : 'គណនាផលចំណេញតាមដំណាំ'}</span>
              </button>
            </div>

            {/* Trust Quote / Partner Info */}
            <div className="flex items-center gap-4 pt-3 border-t border-[#E8E2D5]">
              <div className="flex -space-x-2 overflow-hidden">
                <img 
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FAF8F5] object-cover" 
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=120&q=80" 
                  alt="Farmer Sokha" 
                />
                <img 
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FAF8F5] object-cover" 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" 
                  alt="Farmer Vannak" 
                />
                <img 
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FAF8F5] object-cover" 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" 
                  alt="Farmer Bopha" 
                />
              </div>
              <div className="text-xs text-[#526359]">
                <span className="font-bold text-[#133E2B]">12,400+ Farmers</span> {lang === 'EN' ? 'partnering across Battambang, Kampot, Siem Reap & Kampong Cham.' : 'បានជឿជាក់លើដំណោះស្រាយរបស់យើងទូទាំងប្រទេស'}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Composite Grid with high quality photography */}
          <div className="lg:col-span-5 relative">
            {/* Main Featured Photo Frame */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-[#EFECE4] aspect-[4/5] sm:aspect-[4/4.5] lg:aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
                alt="Lush green organic paddy fields in Cambodia"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              
              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#112A1E]/80 via-transparent to-black/10" />

              {/* Floating Live Badge Top Left */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md border border-[#E8E2D5] flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EBF2EB] flex items-center justify-center text-[#2D6A4F]">
                  <Sprout className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#52796F]">
                    {lang === 'EN' ? 'Soil Health Standard' : 'គុណភាពដី'}
                  </div>
                  <div className="text-xs font-extrabold text-[#133E2B]">
                    {lang === 'EN' ? 'pH 6.5 & High Microbial Count' : 'កម្រិត pH ៦.៥ និងជីវជាតិខ្ពស់'}
                  </div>
                </div>
              </div>

              {/* Floating Bottom Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-[#E8E2D5]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#52B788]" />
                    <span className="text-xs font-bold text-[#133E2B]">
                      {lang === 'EN' ? 'SREMEAS Chamkalue Regenerative Protocol' : 'រូបមន្តកសិកម្មជីវសាស្រ្ត ស្រែមាស'}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-[#D97736] bg-[#FDF0E7] px-2 py-0.5 rounded">
                    {lang === 'EN' ? 'Certified Organic' : 'សរីរាង្គសុទ្ធ'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 text-center border-t border-[#F0EBE1]">
                  <div>
                    <div className="text-xs font-extrabold text-[#2D6A4F]">+42%</div>
                    <div className="text-[10px] text-[#63756A]">{lang === 'EN' ? 'Avg Yield' : 'ទិន្នផល'}</div>
                  </div>
                  <div className="border-x border-[#F0EBE1]">
                    <div className="text-xs font-extrabold text-[#2D6A4F]">-45%</div>
                    <div className="text-[10px] text-[#63756A]">{lang === 'EN' ? 'Input Cost' : 'ថ្លៃដើម'}</div>
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#D97736]">0.0 ppm</div>
                    <div className="text-[10px] text-[#63756A]">{lang === 'EN' ? 'Residue' : 'ជាតិគីមី'}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Small Floating Secondary Photo Asset */}
            <div className="hidden sm:block absolute -bottom-6 -left-8 w-44 rounded-xl overflow-hidden shadow-xl border-4 border-white bg-white">
              <img 
                src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=400&q=80" 
                alt="Organic Bio-input laboratory field testing"
                className="w-full h-28 object-cover" 
              />
              <div className="p-2 bg-white text-center">
                <span className="text-[11px] font-bold text-[#133E2B] block">
                  {lang === 'EN' ? 'Mobile Lab Testing' : 'តេស្តដីតាមចម្ការ'}
                </span>
                <span className="text-[10px] text-[#52796F]">
                  {lang === 'EN' ? 'All 25 Provinces' : '២៥ រាជធានី-ខេត្ត'}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
