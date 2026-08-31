import React, { useState } from 'react';
import { 
  Globe2, 
  Droplets, 
  Sprout, 
  ShieldCheck, 
  Layers, 
  Check, 
  X, 
  MapPin, 
  Trees, 
  Sparkles,
  TrendingDown
} from 'lucide-react';
import { IMPACT_METRICS } from '../data/agriData';

interface SustainabilityImpactProps {
  lang: 'EN' | 'KH';
}

export const SustainabilityImpact: React.FC<SustainabilityImpactProps> = ({ lang }) => {
  const [comparisonTab, setComparisonTab] = useState<'soil' | 'water' | 'biodiversity' | 'farmer'>('soil');

  const comparisonData = {
    soil: {
      title: 'Soil Structure & Microbiome Health',
      conventional: {
        points: [
          'Severe soil acidification (pH drops to < 4.5)',
          'Compacted hardpan preventing deep root growth',
          'Depletion of native mycorrhizae and earthworms',
          'Heavy nutrient leaching during tropical monsoons'
        ],
        badge: 'Degrading Topsoil'
      },
      regenerative: {
        points: [
          'Neutralized balanced pH (6.2 - 6.8) with active humates',
          'Deep, porous sponge structure storing 40% more moisture',
          'Flourishing beneficial bacteria & Trichoderma fungal web',
          'High Cation Exchange Capacity (CEC > 25 meq/100g)'
        ],
        badge: 'Self-Sustaining Living Soil'
      }
    },
    water: {
      title: 'Water Use Efficiency & Watershed Health',
      conventional: {
        points: [
          'High water loss through flood irrigation evaporation',
          'Toxic synthetic nitrate runoff into Mekong & Tonle Sap lakes',
          'High diesel pumping fuel costs during dry season',
          'Salinity buildup in root zones'
        ],
        badge: 'Resource Depletion'
      },
      regenerative: {
        points: [
          '65% water reduction through pressure-compensating drip',
          'Zero toxic runoff protecting freshwater fisheries',
          '100% Solar-powered smart pumping infrastructure',
          'Micro-fertigation delivers nutrition directly to roots'
        ],
        badge: 'Water Positive'
      }
    },
    biodiversity: {
      title: 'Biodiversity & Pollinator Preservation',
      conventional: {
        points: [
          'Broad-spectrum chemical poisons kill honeybees & wasps',
          'Pest resistance leading to stronger, costlier sprays',
          'Destruction of natural predator spiders and frogs',
          'Pesticide drift onto neighboring community villages'
        ],
        badge: 'Ecological Collapse'
      },
      regenerative: {
        points: [
          'Neem and botanical extracts preserve pollinator colonies',
          'Natural IPM balance keeps pest outbreaks below damage threshold',
          'Safe for farmers, field workers, and livestock',
          '0.00 ppm chemical residues for world-class food export'
        ],
        badge: 'Living Ecosystem'
      }
    },
    farmer: {
      title: 'Farmer Economics & Long-Term Prosperity',
      conventional: {
        points: [
          'Rising debt from escalating chemical and fuel expenses',
          'Unstable commodity farmgate pricing',
          'High health risks and medical expenses from chemical exposure',
          'Yield stagnation after several years of synthetic abuse'
        ],
        badge: 'Vulnerable Cycle'
      },
      regenerative: {
        points: [
          '35% - 48% reduction in seasonal input costs',
          'High organic export premiums (+20% to +40% per ton)',
          'Safe working conditions with certified organic inputs',
          'Generational soil asset that increases in value each year'
        ],
        badge: 'Sustainable Wealth'
      }
    }
  };

  const modelFarms = [
    { province: 'Battambang', type: 'Organic Fragrant Rice Cluster', hectares: '18,500 Ha', icon: '🌾' },
    { province: 'Kampot', type: 'PGI Certified Pepper Estates', hectares: '3,200 Ha', icon: '🌿' },
    { province: 'Siem Reap', type: 'Solar Drip Mango & Vegetable Coops', hectares: '8,400 Ha', icon: '🥭' },
    { province: 'Kampong Cham', type: 'Regenerative Cashew & Cassava', hectares: '11,200 Ha', icon: '🌰' },
    { province: 'Mondulkiri', type: 'Highland Organic Avocado & Coffee', hectares: '7,200 Ha', icon: '🥑' },
  ];

  return (
    <section id="impact-section" className="py-20 bg-[#133E2B] text-white relative overflow-hidden">
      
      {/* Background Subtle Map Texture */}
      <div className="absolute inset-0 opacity-10 bg-earth-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-[#1B4D3E] text-[#95D5B2] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#2D6A4F]">
            <Globe2 className="w-3.5 h-3.5" />
            {lang === 'EN' ? 'Ecological & Community Stewardship' : 'ការការពារបរិស្ថាន និងការអភិវឌ្ឍសហគមន៍'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {lang === 'EN' ? 'Measurable Regenerative Impact Across Cambodia' : 'ផលប៉ះពាល់វិជ្ជមានជាក់ស្តែងលើបរិស្ថាន និងកសិករ'}
          </h2>
          <p className="text-[#C5DDC5] text-base sm:text-lg">
            {lang === 'EN'
              ? 'Our mission is to prove that biological, organic agriculture produces higher commercial yields, purifies our water bodies, and restores biological abundance.'
              : 'ការបញ្ជាក់ថាកសិកម្មសរីរាង្គមិនត្រឹមតែការពារធម្មជាតិប៉ុណ្ណោះទេ ថែមទាំងផ្តល់ទិន្នផលខ្ពស់ និងប្រាក់ចំណេញយូរអង្វែង។'}
          </p>
        </div>

        {/* 4 Big Impact Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {IMPACT_METRICS.map((metric, idx) => (
            <div 
              key={idx} 
              className="bg-[#1A4333] border border-[#245E48] p-6 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {metric.number}
                </div>
                <div className="text-sm font-bold text-[#95D5B2]">
                  {metric.label}
                </div>
              </div>
              <p className="text-xs text-[#A3C4BC] leading-relaxed pt-4 border-t border-[#245E48] mt-4">
                {metric.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Showcase: Conventional vs Regenerative */}
        <div className="bg-[#184534] border border-[#2D6A4F] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#95D5B2] block">
                {lang === 'EN' ? 'Direct Technical Comparison' : 'ការប្រៀបធៀបបច្ចេកទេស'}
              </span>
              <h3 className="font-heading text-2xl font-bold text-white">
                {comparisonData[comparisonTab].title}
              </h3>
            </div>

            {/* Comparison Tabs */}
            <div className="flex items-center gap-1.5 bg-[#112A1E] p-1.5 rounded-xl border border-[#245E48] overflow-x-auto scrollbar-none">
              {(['soil', 'water', 'biodiversity', 'farmer'] as const).map((tabKey) => {
                const isSelected = comparisonTab === tabKey;
                const labels = {
                  soil: lang === 'EN' ? 'Soil Health' : 'ដី',
                  water: lang === 'EN' ? 'Water Tech' : 'ទឹក',
                  biodiversity: lang === 'EN' ? 'Biodiversity' : 'បរិស្ថាន',
                  farmer: lang === 'EN' ? 'Farmer ROI' : 'សេដ្ឋកិច្ច'
                };
                return (
                  <button
                    key={tabKey}
                    id={`impact-tab-${tabKey}`}
                    onClick={() => setComparisonTab(tabKey)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#2D6A4F] text-white shadow-xs'
                        : 'text-[#8FA89B] hover:text-white'
                    }`}
                  >
                    {labels[tabKey]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Side-by-Side Comparison Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Conventional Chemical Box */}
            <div className="bg-[#112A1E]/80 border border-[#3E2B2B] p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#E78B8B] flex items-center gap-1.5">
                  <X className="w-4 h-4 text-[#E78B8B]" />
                  {lang === 'EN' ? 'Conventional Chemical Farming' : 'កសិកម្មប្រើប្រាស់គីមីបែបចាស់'}
                </span>
                <span className="text-[10px] font-bold bg-[#381F1F] text-[#FCA5A5] px-2 py-0.5 rounded">
                  {comparisonData[comparisonTab].conventional.badge}
                </span>
              </div>
              <ul className="space-y-2.5">
                {comparisonData[comparisonTab].conventional.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#D1C7C7]">
                    <span className="text-[#E78B8B] font-bold mt-0.5">✕</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Angkor Green Regenerative Box */}
            <div className="bg-[#1B4D3E]/90 border border-[#52B788] p-6 rounded-2xl space-y-4 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#95D5B2] flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#95D5B2]" />
                  {lang === 'EN' ? 'Angkor Green Regenerative Protocol' : 'រូបមន្តកសិកម្មជីវសាស្រ្ត អាងគរ ហ្គ្រីន'}
                </span>
                <span className="text-[10px] font-bold bg-[#2D6A4F] text-[#E8F5E9] px-2 py-0.5 rounded">
                  {comparisonData[comparisonTab].regenerative.badge}
                </span>
              </div>
              <ul className="space-y-2.5">
                {comparisonData[comparisonTab].regenerative.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#E8F0EA]">
                    <Check className="w-3.5 h-3.5 text-[#52B788] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* Model Farms & Provincial Presence */}
        <div className="mt-14 pt-10 border-t border-[#245E48]">
          <div className="text-center max-w-xl mx-auto mb-8 space-y-1">
            <h4 className="font-heading text-lg font-bold text-white">
              {lang === 'EN' ? 'Model Demonstration Farms & Distribution Network' : 'បណ្តាញចម្ការគំរូ និងមជ្ឈមណ្ឌលចែកចាយតាមខេត្ត'}
            </h4>
            <p className="text-xs text-[#A3C4BC]">
              {lang === 'EN' ? 'Visit our active field trials and meet technical agronomists on-site.' : 'ចូលរួមទស្សនកិច្ចចម្ការគំរូ និងពិភាក្សាជាមួយអ្នកជំនាញផ្ទាល់'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {modelFarms.map((farm, idx) => (
              <div key={idx} className="bg-[#1A4333] border border-[#245E48] p-4 rounded-xl text-center space-y-1">
                <div className="text-2xl mb-1">{farm.icon}</div>
                <div className="text-xs font-bold text-white flex items-center justify-center gap-1">
                  <MapPin className="w-3 h-3 text-[#D97736]" />
                  <span>{farm.province}</span>
                </div>
                <div className="text-[11px] text-[#A3C4BC] font-medium leading-tight">{farm.type}</div>
                <div className="text-[10px] font-extrabold text-[#95D5B2] pt-1">{farm.hectares}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
