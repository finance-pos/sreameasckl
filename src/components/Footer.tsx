import React, { useState } from 'react';
import { Leaf, Phone, Mail, MapPin, ShieldCheck, ArrowRight, CheckCircle2, Globe, Heart } from 'lucide-react';

interface FooterProps {
  lang: 'EN' | 'KH';
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer id="footer-section" className="bg-[#112A1E] text-[#E8F0EA] pt-16 pb-12 border-t border-[#1F4332]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#224A37]">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1B4D3E] to-[#2D6A4F] flex items-center justify-center shadow-md">
                <Leaf className="w-5 h-5 text-[#95D5B2]" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl tracking-tight text-white">
                  SRE<span className="text-[#D97736]">MEAS</span>
                </span>
                <span className="text-[10px] font-bold text-[#8FA89B] uppercase tracking-wider">
                  CHAMKALUE BRANCH • AGRI-SOLUTIONS
                </span>
              </div>
            </div>

            <p className="text-xs text-[#A3C4BC] leading-relaxed">
              {lang === 'EN'
                ? 'Sre Meas Chamkalue Branch: Empowering farmers with biological bio-stimulants, certified organic pest protection, solar precision drip irrigation, and high-yield heirloom seed genetics.'
                : 'ស្រែមាស សាខាចំការលើ៖ ផ្តល់ដំណោះស្រាយកសិកម្មជីវសាស្រ្ត ជីសរីរាង្គ ប្រព័ន្ធដំណក់ទឹកសូឡា និងពូជដំណាំសុទ្ធ ដើម្បីកសាងអនាគតកសិកម្មចីរភាពនៅកម្ពុជា។'}
            </p>

            <div className="space-y-1.5 text-xs text-[#C5DDC5]">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D97736]" />
                <span className="font-semibold">+855 (0) 23 888 678 / +855 12 800 900</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#95D5B2]" />
                <span>chamkalue@sremeas-agri.com.kh</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D97736]" />
                <span>Branch: Chamkar Leu Agri-Complex, National Rd 71, Kampong Cham, Cambodia</span>
              </div>
            </div>
          </div>

          {/* Provincial Hubs Col */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {lang === 'EN' ? 'Regional Distribution Hubs' : 'មជ្ឈមណ្ឌលចែកចាយតាមតំបន់'}
            </h4>
            <ul className="space-y-2 text-xs text-[#A3C4BC]">
              <li className="flex items-start gap-1.5">
                <span className="text-[#95D5B2] font-bold">•</span>
                <div>
                  <strong className="text-white">Chamkalue Main Branch:</strong> National Road 71, Chamkar Leu, Kampong Cham
                </div>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#95D5B2] font-bold">•</span>
                <div>
                  <strong className="text-white">Battambang Hub:</strong> National Road 5, Sangke District
                </div>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#95D5B2] font-bold">•</span>
                <div>
                  <strong className="text-white">Kampot Center:</strong> Tuek Chhou Pepper Corridor
                </div>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#95D5B2] font-bold">•</span>
                <div>
                  <strong className="text-white">Siem Reap Ag-Lab:</strong> Puok District Demo Center
                </div>
              </li>
            </ul>
          </div>

          {/* Core Offerings Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {lang === 'EN' ? 'Solutions' : 'ដំណោះស្រាយ'}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#A3C4BC]">
              <li><a href="#solutions-section" className="hover:text-[#95D5B2] transition-colors">Bio-Fertilizers & Humates</a></li>
              <li><a href="#solutions-section" className="hover:text-[#95D5B2] transition-colors">Botanical Neem IPM</a></li>
              <li><a href="#solutions-section" className="hover:text-[#95D5B2] transition-colors">Solar Drip Irrigation</a></li>
              <li><a href="#solutions-section" className="hover:text-[#95D5B2] transition-colors">Phka Rumduol F1 Seeds</a></li>
              <li><a href="#calculator-section" className="hover:text-[#95D5B2] transition-colors">Farm ROI Calculator</a></li>
              <li><a href="#advisory-section" className="hover:text-[#95D5B2] transition-colors">Agronomy Library</a></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              {lang === 'EN' ? 'Agri-Advisory & Market Bulletins' : 'ព្រឹត្តិបត្រកសិកម្ម និងតម្លៃទីផ្សារ'}
            </h4>
            <p className="text-xs text-[#A3C4BC]">
              {lang === 'EN'
                ? 'Receive monthly organic crop disease alerts, rainfall forecasts, and bio-nutrition schedules.'
                : 'ទទួលបានការជូនដំណឹងពីជំងឺរាតត្បាតដំណាំ និងតម្លៃកសិផលសរីរាង្គ។'}
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#1B4D3E] p-3 rounded-xl text-xs text-[#95D5B2] border border-[#2D6A4F]">
                <CheckCircle2 className="w-4 h-4" />
                <span>{lang === 'EN' ? 'Subscribed to Agri-Bulletin!' : 'បានជាវព្រឹត្តិបត្រដោយជោគជ័យ!'}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="farmer@example.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#1A3D2D] border border-[#2D6A4F] text-white placeholder-[#8FA89B] focus:outline-none focus:border-[#95D5B2]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-[#2D6A4F] hover:bg-[#3D8363] text-white text-xs font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  <span>{lang === 'EN' ? 'Subscribe' : 'ជាវព្រឹត្តិបត្រ'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            {/* Certification Badges Row */}
            <div className="pt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[9px] font-bold bg-[#1A3D2D] text-[#95D5B2] px-2 py-1 rounded border border-[#2D6A4F]">
                USDA ORGANIC
              </span>
              <span className="text-[9px] font-bold bg-[#1A3D2D] text-[#95D5B2] px-2 py-1 rounded border border-[#2D6A4F]">
                EU ORGANIC
              </span>
              <span className="text-[9px] font-bold bg-[#1A3D2D] text-[#95D5B2] px-2 py-1 rounded border border-[#2D6A4F]">
                CamGAP
              </span>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8FA89B]">
          <div>
            © {new Date().getFullYear()} SREMEAS (Chamkalue Branch) Agri-Solutions Co., Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Organic Certification Standards</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Lab Testing Verification</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
