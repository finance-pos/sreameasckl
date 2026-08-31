export type ProductCategory = 
  | 'all'
  | 'bio-fertilizers'
  | 'soil-conditioners'
  | 'organic-protection'
  | 'smart-irrigation'
  | 'certified-seeds'
  | 'organic-harvest';

export interface Product {
  id: string;
  name: string;
  khmerName?: string;
  category: 'bio-fertilizers' | 'soil-conditioners' | 'organic-protection' | 'smart-irrigation' | 'certified-seeds' | 'organic-harvest';
  categoryLabel: string;
  tagline: string;
  description: string;
  fullDetails: string;
  activeIngredients: string[];
  benefits: string[];
  dosage: string;
  suitableCrops: string[];
  certifications: ('USDA Organic' | 'EU Organic' | 'CamGAP' | 'ECOCERT' | 'Non-GMO')[];
  packagingSizes: string[];
  priceEstimate?: string;
  image: string;
  badge?: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  featured?: boolean;
}

export interface SolutionPillar {
  id: string;
  title: string;
  khmerTitle?: string;
  tagline: string;
  iconName: string;
  description: string;
  heroImage: string;
  keyBenefits: string[];
  technicalSpecs: { label: string; value: string }[];
  impactMetric: { value: string; label: string };
  cropsSupported: string[];
}

export interface FarmerStory {
  id: string;
  farmerName: string;
  location: string;
  province: string;
  cropType: string;
  farmSize: string;
  transitionYear: string;
  quote: string;
  story: string;
  yieldIncrease: string;
  costReduction: string;
  soilHealthGain: string;
  image: string;
  certification: string;
}

export interface AdvisoryGuide {
  id: string;
  title: string;
  category: 'Soil Health' | 'Pest Management' | 'Irrigation Tech' | 'Seasonal Calendar';
  readTime: string;
  publishedDate: string;
  author: string;
  authorRole: string;
  excerpt: string;
  content: string[];
  image: string;
  downloadablePdf?: string;
}

export interface CropProfile {
  id: string;
  name: string;
  khmerName: string;
  icon: string;
  typicalSeason: string;
  waterNeed: 'Low' | 'Moderate' | 'High';
  commonPests: string[];
  recommendedKit: string[];
  avgYieldPerHa: string;
  potentialOrganicYield: string;
  estimatedCostSavingPct: number;
}
