import React, { useState } from 'react';
import { Quote, TrendingUp, MapPin, Award, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import { FARMER_STORIES } from '../data/agriData';
import { FarmerStory } from '../types';

interface CaseStudiesProps {
  lang: 'EN' | 'KH';
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ lang }) => {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);
  const activeStory = FARMER_STORIES[selectedStoryIndex];

  return (
    <section id="stories-section" className="py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#EBF2EB] text-[#1B4D3E] text-xs font-bold px-3 py-1 rounded-full border border-[#C6DFC6] uppercase tracking-wider">
              <Quote className="w-3.5 h-3.5 text-[#2D6A4F]" />
              {lang === 'EN' ? 'Proven Field Testimonials' : 'លទ្ធផលជាក់ស្តែងពីកសិករគំរូ'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#133E2B] tracking-tight">
              {lang === 'EN' ? 'Real Stories from the Cambodian Harvest' : 'បទពិសោធន៍ពិតពីកសិករទូទាំងកម្ពុជា'}
            </h2>
            <p className="text-[#526359] text-base">
              {lang === 'EN'
                ? 'Discover how smallholders and commercial plantation owners transitioned away from expensive chemicals into certified organic prosperity.'
                : 'ស្វែងយល់ពីដំណើរផ្លាស់ប្តូររបស់កសិករឆ្ពោះទៅកាន់ការដាំដុះសរីរាង្គដែលមាននិរន្តរភាព និងទទួលបានចំណូលខ្ពស់។'}
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              id="prev-story-btn"
              onClick={() => setSelectedStoryIndex((prev) => (prev > 0 ? prev - 1 : FARMER_STORIES.length - 1))}
              className="w-10 h-10 rounded-full border border-[#D5CEC0] bg-white flex items-center justify-center text-[#133E2B] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              aria-label="Previous story"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="next-story-btn"
              onClick={() => setSelectedStoryIndex((prev) => (prev < FARMER_STORIES.length - 1 ? prev + 1 : 0))}
              className="w-10 h-10 rounded-full border border-[#D5CEC0] bg-white flex items-center justify-center text-[#133E2B] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              aria-label="Next story"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Story Showcase Card */}
        <div className="bg-white rounded-3xl border border-[#E0D9CB] shadow-xl overflow-hidden mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Farmer Photo & Badge */}
            <div className="lg:col-span-5 relative bg-[#EFECE4] min-h-[320px] lg:min-h-full">
              <img
                src={activeStory.image}
                alt={activeStory.farmerName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 bg-[#133E2B]/90 backdrop-blur-md text-[#95D5B2] text-xs font-bold px-3 py-1.5 rounded-lg border border-white/20">
                  <Award className="w-3.5 h-3.5 text-[#D97736]" />
                  {activeStory.certification}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="font-heading text-xl font-bold">{activeStory.farmerName}</div>
                <div className="text-xs text-[#E8F0EA] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#95D5B2]" />
                  <span>{activeStory.location}</span>
                </div>
              </div>
            </div>

            {/* Story Details & Impact Figures */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-[#D97736] bg-[#FDF0E7] px-2.5 py-1 rounded-md">
                    {activeStory.cropType}
                  </span>
                  <span className="text-[#63756A] bg-[#FAF8F5] px-2.5 py-1 rounded-md border border-[#EBE5DA] font-medium">
                    Farm Area: {activeStory.farmSize}
                  </span>
                  <span className="text-[#63756A] bg-[#FAF8F5] px-2.5 py-1 rounded-md border border-[#EBE5DA] font-medium">
                    {activeStory.transitionYear}
                  </span>
                </div>

                {/* Main Quote */}
                <blockquote className="font-display text-lg sm:text-xl text-[#133E2B] font-medium italic leading-relaxed">
                  "{activeStory.quote}"
                </blockquote>

                {/* Narrative Paragraph */}
                <p className="text-xs sm:text-sm text-[#526359] leading-relaxed">
                  {activeStory.story}
                </p>
              </div>

              {/* Verified Result Metrics */}
              <div className="pt-4 border-t border-[#F0EBE1] grid grid-cols-3 gap-3 text-center">
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#EBE5DA]">
                  <div className="font-heading text-lg sm:text-2xl font-black text-[#2D6A4F]">
                    {activeStory.yieldIncrease}
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#63756A] font-medium">
                    {lang === 'EN' ? 'Yield Increase' : 'ទិន្នផលកើនឡើង'}
                  </div>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#EBE5DA]">
                  <div className="font-heading text-lg sm:text-2xl font-black text-[#2D6A4F]">
                    {activeStory.costReduction}
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#63756A] font-medium">
                    {lang === 'EN' ? 'Chemical Cost Cut' : 'កាត់បន្ថយថ្លៃដើម'}
                  </div>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#EBE5DA]">
                  <div className="font-heading text-xs sm:text-sm font-bold text-[#133E2B] line-clamp-1 mt-1">
                    {activeStory.soilHealthGain}
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#63756A] font-medium">
                    {lang === 'EN' ? 'Soil Health Recovery' : 'ការស្តារគុណភាពដី'}
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Thumbnail Selector Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FARMER_STORIES.map((story, idx) => {
            const isCurrent = idx === selectedStoryIndex;
            return (
              <div
                key={story.id}
                id={`story-card-thumb-${story.id}`}
                onClick={() => setSelectedStoryIndex(idx)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                  isCurrent
                    ? 'bg-white border-[#2D6A4F] ring-2 ring-[#2D6A4F]/20 shadow-md'
                    : 'bg-white/70 border-[#E0D9CB] hover:bg-white hover:border-[#8FA89B]'
                }`}
              >
                <img
                  src={story.image}
                  alt={story.farmerName}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-[#133E2B]">{story.farmerName}</div>
                  <div className="text-[11px] text-[#52796F] font-medium">{story.province} • {story.cropType.split(' ')[1] || 'Farm'}</div>
                  <div className="text-[10px] font-extrabold text-[#2D6A4F]">{story.yieldIncrease} Yield</div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
