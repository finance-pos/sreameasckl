import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Sprout, 
  TrendingUp, 
  DollarSign, 
  Droplets, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Info,
  Calendar
} from 'lucide-react';
import { CROP_PROFILES } from '../data/agriData';
import { CropProfile } from '../types';

interface CropAdvisorToolProps {
  onApplyRecommendedKit: (productNames: string[]) => void;
  onBookSoilTest: () => void;
  lang: 'EN' | 'KH';
}

export const CropAdvisorTool: React.FC<CropAdvisorToolProps> = ({
  onApplyRecommendedKit,
  onBookSoilTest,
  lang,
}) => {
  const [selectedCropId, setSelectedCropId] = useState<string>(CROP_PROFILES[0].id);
  const [farmHectares, setFarmHectares] = useState<number>(3);
  const [soilType, setSoilType] = useState<string>('acidic-sandy');
  const [currentMethod, setCurrentMethod] = useState<string>('chemical');

  const activeCrop = useMemo(() => {
    return CROP_PROFILES.find(c => c.id === selectedCropId) || CROP_PROFILES[0];
  }, [selectedCropId]);

  // Financial & agronomic calculation model
  const calculations = useMemo(() => {
    let baseYieldValuePerHa = 1400; // $ baseline
    let chemicalCostPerHa = 480;

    if (activeCrop.id === 'crop-rice') {
      baseYieldValuePerHa = 1600;
      chemicalCostPerHa = 420;
    } else if (activeCrop.id === 'crop-pepper') {
      baseYieldValuePerHa = 9500;
      chemicalCostPerHa = 1800;
    } else if (activeCrop.id === 'crop-mango') {
      baseYieldValuePerHa = 4500;
      chemicalCostPerHa = 1200;
    } else if (activeCrop.id === 'crop-cashew') {
      baseYieldValuePerHa = 2800;
      chemicalCostPerHa = 650;
    } else if (activeCrop.id === 'crop-vegetables') {
      baseYieldValuePerHa = 6200;
      chemicalCostPerHa = 1400;
    }

    // Adjust for current method
    const inputSavingRatio = currentMethod === 'chemical' ? 0.45 : 0.25;
    const annualInputSavings = Math.round(chemicalCostPerHa * inputSavingRatio * farmHectares);

    // Yield uplift
    const yieldUpliftPct = soilType === 'acidic-sandy' ? 42 : 35;
    const additionalGrossRevenue = Math.round(baseYieldValuePerHa * (yieldUpliftPct / 100) * farmHectares);

    // Total net profit increase
    const totalProfitIncrease = annualInputSavings + additionalGrossRevenue;

    // Environmental metrics
    const chemicalFertilizerAvoidedKg = Math.round(farmHectares * (currentMethod === 'chemical' ? 380 : 150));
    const waterSavedCubicMeters = Math.round(farmHectares * 950);

    return {
      annualInputSavings,
      additionalGrossRevenue,
      totalProfitIncrease,
      yieldUpliftPct,
      chemicalFertilizerAvoidedKg,
      waterSavedCubicMeters,
    };
  }, [activeCrop, farmHectares, soilType, currentMethod]);

  return (
    <section id="calculator-section" className="py-20 bg-[#FAF8F5] relative overflow-hidden">
      
      {/* Background Decorative Pattern */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 bg-[#FDF0E7] text-[#D97736] text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider border border-[#F5D8C3]">
            <Calculator className="w-3.5 h-3.5" />
            {lang === 'EN' ? 'Smart Agronomy & ROI Simulator' : 'កម្មវិធីគណនាផលចំណេញ និងរូបមន្តដាំដុះ'}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#133E2B] tracking-tight">
            {lang === 'EN' ? 'Calculate Your Farm’s Organic Transition Gain' : 'គណនាប្រាក់ចំណេញពីការផ្លាស់ប្តូរមកប្រើជីសរីរាង្គ'}
          </h2>
          <p className="text-[#526359] text-base sm:text-lg">
            {lang === 'EN'
              ? 'Select your crop and acreage to simulate biological yield enhancement, chemical expenditure reduction, and customized nutrition protocols.'
              : 'ជ្រើសរើសប្រភេទដំណាំ និងទំហំដី ដើម្បីមើលការកើនឡើងនៃប្រាក់ចំណេញ និងកាលវិភាគប្រើប្រាស់ជីជីវសាស្រ្ត។'}
          </p>
        </div>

        {/* Simulator Main Interactive Grid */}
        <div className="bg-white rounded-3xl border border-[#E0D9CB] shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: Farm Parameters Inputs */}
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-7 border-b lg:border-b-0 lg:border-r border-[#E0D9CB]">
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#133E2B] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1B4D3E] text-white flex items-center justify-center text-xs">1</span>
                  {lang === 'EN' ? 'Select Primary Crop' : 'ជ្រើសរើសដំណាំចម្បង'}
                </span>
                <span className="text-xs text-[#52796F] font-semibold">
                  {lang === 'EN' ? 'Season:' : 'រដូវកាល:'} {activeCrop.typicalSeason}
                </span>
              </div>

              {/* Crop Radio Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CROP_PROFILES.map((crop) => {
                  const isSelected = crop.id === selectedCropId;
                  return (
                    <button
                      key={crop.id}
                      id={`crop-select-btn-${crop.id}`}
                      onClick={() => setSelectedCropId(crop.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#EBF2EB] border-[#2D6A4F] ring-2 ring-[#2D6A4F]/20'
                          : 'bg-[#FAF8F5] border-[#E5DFD3] hover:border-[#8FA89B]'
                      }`}
                    >
                      <div className="text-xl mb-1">{crop.icon}</div>
                      <div>
                        <div className="text-xs font-bold text-[#133E2B] line-clamp-1">{crop.name.split('(')[0]}</div>
                        <div className="text-[10px] text-[#5C6F64] font-medium">{crop.khmerName}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Farm Size Slider & Presets */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#133E2B] flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#1B4D3E] text-white flex items-center justify-center text-xs">2</span>
                    {lang === 'EN' ? 'Farm Size (Hectares)' : 'ទំហំផ្ទៃដីដាំដុះ (ហិកតា)'}
                  </span>
                  <div className="text-sm font-bold text-[#133E2B] bg-[#FAF8F5] px-3 py-1 rounded-lg border border-[#E0D9CB]">
                    {farmHectares} {lang === 'EN' ? 'Hectares' : 'ហិកតា'} ({farmHectares * 10000} m²)
                  </div>
                </div>

                <input
                  id="farm-hectares-range-slider"
                  type="range"
                  min="0.5"
                  max="50"
                  step="0.5"
                  value={farmHectares}
                  onChange={(e) => setFarmHectares(parseFloat(e.target.value))}
                  className="w-full h-2.5 bg-[#E8E2D5] rounded-lg appearance-none cursor-pointer accent-[#2D6A4F]"
                />

                {/* Quick Presets */}
                <div className="flex items-center gap-2 pt-1">
                  {[1, 3, 5, 10, 25, 50].map((preset) => (
                    <button
                      key={preset}
                      id={`preset-ha-${preset}`}
                      onClick={() => setFarmHectares(preset)}
                      className={`text-xs px-2.5 py-1 rounded-md font-semibold transition-colors ${
                        farmHectares === preset
                          ? 'bg-[#1B4D3E] text-white'
                          : 'bg-[#F4F1EA] text-[#526359] hover:bg-[#EAE4D7]'
                      }`}
                    >
                      {preset} Ha
                    </button>
                  ))}
                </div>
              </div>

              {/* Soil Condition & Current Practice */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#133E2B] block">
                    {lang === 'EN' ? 'Current Soil State' : 'ស្ថានភាពដីបច្ចុប្បន្ន'}
                  </label>
                  <select
                    id="soil-condition-dropdown"
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="w-full py-2.5 px-3 rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] text-xs font-semibold text-[#133E2B]"
                  >
                    <option value="acidic-sandy">{lang === 'EN' ? 'Acidic Sandy (pH < 5.0)' : 'ដីខ្សាច់ជូរខ្លាំង (pH < 5.0)'}</option>
                    <option value="clay-compacted">{lang === 'EN' ? 'Compacted Heavy Clay' : 'ដីឥដ្ឋរឹង ហាប់'}</option>
                    <option value="red-basalt">{lang === 'EN' ? 'Red Basalt Loam' : 'ដីក្រហមបាសាល់'}</option>
                    <option value="alluvial">{lang === 'EN' ? 'River Basin Alluvial' : 'ដីល្បាប់មាត់ទន្លេ'}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#133E2B] block">
                    {lang === 'EN' ? 'Current Fertilizer Regime' : 'របៀបដាំដុះបច្ចុប្បន្ន'}
                  </label>
                  <select
                    id="current-regime-dropdown"
                    value={currentMethod}
                    onChange={(e) => setCurrentMethod(e.target.value)}
                    className="w-full py-2.5 px-3 rounded-xl border border-[#D5CEC0] bg-[#FAF8F5] text-xs font-semibold text-[#133E2B]"
                  >
                    <option value="chemical">{lang === 'EN' ? '100% Chemical NPK & Pesticides' : 'ប្រើគីមីសុទ្ធ ១០០%'}</option>
                    <option value="mixed">{lang === 'EN' ? '50/50 Mixed Chemical/Manure' : 'ចម្រុះគីមី និងជីធម្មជាតិ'}</option>
                    <option value="transitioning">{lang === 'EN' ? 'In Transition to Organic' : 'កំពុងប្តូរមកសរីរាង្គ'}</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Right Column: Live Projected Gains & Recommended Protocol */}
            <div className="lg:col-span-6 p-6 sm:p-10 bg-[#FAF8F5] flex flex-col justify-between space-y-7">
              
              <div className="space-y-6">
                
                {/* Highlight Profit Card */}
                <div className="bg-[#133E2B] text-white p-6 rounded-2xl shadow-lg relative overflow-hidden space-y-4">
                  <div className="absolute right-0 top-0 -mt-6 -mr-6 w-32 h-32 rounded-full bg-[#2D6A4F] opacity-40 blur-2xl" />
                  
                  <div className="flex items-center justify-between text-xs text-[#95D5B2] font-bold uppercase tracking-wider">
                    <span>{lang === 'EN' ? 'Projected Annual Net Profit Uplift' : 'ការកើនឡើងនៃប្រាក់ចំណេញសរុបប្រចាំឆ្នាំ'}</span>
                    <Sparkles className="w-4 h-4 text-[#D97736]" />
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-4xl sm:text-5xl font-black text-white">
                      +${calculations.totalProfitIncrease.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#C5DDC5] font-medium">
                      / {lang === 'EN' ? 'year across' : 'ឆ្នាំ លើផ្ទៃដី'} {farmHectares} Ha
                    </span>
                  </div>

                  {/* Breakdown sub-metrics */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#245E48] text-xs">
                    <div>
                      <div className="text-[11px] text-[#A3C4BC]">{lang === 'EN' ? 'Chemical Cost Saved' : 'សន្សំថ្លៃជីគីមី'}</div>
                      <div className="text-sm font-bold text-[#95D5B2]">+${calculations.annualInputSavings.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#A3C4BC]">{lang === 'EN' ? 'Organic Yield Value' : 'តម្លៃទិន្នផលបន្ថែម'}</div>
                      <div className="text-sm font-bold text-[#95D5B2]">+${calculations.additionalGrossRevenue.toLocaleString()}</div>
                    </div>
                  </div>
                </div>

                {/* Ecological Scorecard */}
                <div className="grid grid-cols-3 gap-2 bg-white p-3.5 rounded-xl border border-[#E0D9CB]">
                  <div className="text-center">
                    <div className="text-xs font-extrabold text-[#2D6A4F]">+{calculations.yieldUpliftPct}%</div>
                    <div className="text-[10px] text-[#63756A] font-medium">{lang === 'EN' ? 'Yield Gain' : 'ទិន្នផលកើន'}</div>
                  </div>
                  <div className="text-center border-x border-[#F0EBE1]">
                    <div className="text-xs font-extrabold text-[#D97736]">{calculations.chemicalFertilizerAvoidedKg} kg</div>
                    <div className="text-[10px] text-[#63756A] font-medium">{lang === 'EN' ? 'Chemicals Cut' : 'កាត់បន្ថយគីមី'}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-extrabold text-[#1B4D3E]">{calculations.waterSavedCubicMeters} m³</div>
                    <div className="text-[10px] text-[#63756A] font-medium">{lang === 'EN' ? 'Water Saved' : 'សន្សំទឹក'}</div>
                  </div>
                </div>

                {/* Recommended Kit Package for this Crop */}
                <div className="space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#133E2B]">
                    {lang === 'EN' ? 'Recommended Angkor Green Protocol Package:' : 'កញ្ចប់រូបមន្តសរីរាង្គដែលបានណែនាំ:'}
                  </div>
                  <div className="space-y-1.5">
                    {activeCrop.recommendedKit.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs bg-white p-2.5 rounded-lg border border-[#E8E2D5]">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6A4F]" />
                          <span className="font-semibold text-[#1D2A20]">{item}</span>
                        </div>
                        <span className="text-[10px] font-bold text-[#52796F] bg-[#EBF2EB] px-2 py-0.5 rounded">
                          Stage {idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Simulator Actions */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  id="apply-calculated-kit-btn"
                  onClick={() => onApplyRecommendedKit(activeCrop.recommendedKit)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1B4D3E] hover:bg-[#133E2B] text-white text-xs font-bold py-3 px-4 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#95D5B2]" />
                  <span>{lang === 'EN' ? 'Add Recommended Kit to Quote' : 'បញ្ចូលកញ្ចប់នេះទៅក្នុងសំណើសុំតម្លៃ'}</span>
                </button>

                <button
                  id="book-soil-test-simulator-btn"
                  onClick={onBookSoilTest}
                  className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#EFECE4] text-[#133E2B] text-xs font-bold py-3 px-4 rounded-xl border border-[#D5CEC0] transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#D97736]" />
                  <span>{lang === 'EN' ? 'Schedule Soil Testing' : 'កក់ការចុះវិភាគដី'}</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
