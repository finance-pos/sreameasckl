import { Product, SolutionPillar, FarmerStory, AdvisoryGuide, CropProfile } from '../types';

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: 'bio-nutrition',
    title: 'Biological Nutrition & Soil Revitalization',
    khmerTitle: 'អាហារូបត្ថម្ភជីវសាស្រ្ត និងការស្តារដី',
    tagline: 'Regenerating depleted soils with live micro-flora, humic compounds, and plant-derived bio-stimulants.',
    iconName: 'Sprout',
    description: 'Our biological nutrition portfolio replaces harsh synthetic chemicals with potent microbial inoculants, amino acid complexes, and cold-extracted seaweed concentrates. It restores natural soil mycorrhizae, boosts cation exchange capacity (CEC), and ensures strong root architecture.',
    heroImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    keyBenefits: [
      'Increases soil organic matter and beneficial microflora by up to 340%',
      'Stimulates deep fibrous root penetration for extreme drought resilience',
      'Significantly lowers nitrate runoff into critical watersheds like Tonle Sap basin',
      'Accelerates nutrient uptake efficiency by chelation'
    ],
    technicalSpecs: [
      { label: 'Organic Matter Content', value: '> 65% Humic/Fulvic active fractions' },
      { label: 'Microbial Count', value: '1.2 x 10^9 CFU/ml Trichoderma & Bacillus' },
      { label: 'Heavy Metal Compliance', value: 'Zero detectable Pb, Cd, As' },
      { label: 'Application Mode', value: 'Drip fertigation, foliar spray, root drench' }
    ],
    impactMetric: { value: '+34%', label: 'Average Soil Organic Carbon Improvement' },
    cropsSupported: ['Phka Rumduol Rice', 'Kampot Pepper', 'Keo Romeat Mango', 'Cashew', 'Highland Cassava']
  },
  {
    id: 'eco-crop-protection',
    title: 'Botanical & Eco-Friendly Crop Protection',
    khmerTitle: 'ការការពារដំណាំតាមបែបធម្មជាតិ',
    tagline: 'Defending your harvest with botanical extracts, microbial antagonists, and zero toxic chemical residues.',
    iconName: 'ShieldCheck',
    description: 'Modern organic farming does not mean sacrificing crop defense. We harness the natural biochemistry of cold-pressed Azadirachta indica (Neem), Beauveria bassiana entomopathogens, and mineral silicates to break pest lifecycles without harming honeybees or earthworms.',
    heroImage: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=80',
    keyBenefits: [
      'Zero Pre-Harvest Interval (PHI) — harvest produce safely anytime',
      'Broad-spectrum control over thrips, stem borers, aphids, and blast fungi',
      'Preserves pollinator populations and predatory insect balances',
      'Compliant with strict EU/US maximum residue limits (MRL = 0.00 ppm)'
    ],
    technicalSpecs: [
      { label: 'Active Principle', value: 'Botanical Azadirachtin, Pongamia, Bacillus subtilis' },
      { label: 'Target Pests', value: 'Brown planthopper, fall armyworm, powdery mildew, blast' },
      { label: 'Eco-Toxicity', value: 'Non-toxic to aquatic fauna & honeybees' },
      { label: 'Storage Stability', value: '24 months in tropical ambient storage' }
    ],
    impactMetric: { value: '0.00 ppm', label: 'Harmful Chemical Residue in Harvest' },
    cropsSupported: ['Export Rice', 'Kampot Pepper', 'Greenhouse Melons', 'Organic Chili', 'Citrus']
  },
  {
    id: 'precision-irrigation',
    title: 'Smart Precision Irrigation & Solar Hydro',
    khmerTitle: 'ប្រព័ន្ធស្រោចស្រពឆ្លាតវៃ និងថាមពលពន្លឺព្រះអាទិត្យ',
    tagline: 'Maximizing every drop with automated solar pumping, drip line tech, and micro-fertigation.',
    iconName: 'Droplets',
    description: 'Combat erratic dry seasons and climate volatility. Our turn-key smart irrigation packages integrate high-efficiency DC solar submersible pumps with pressure-compensating drip tubing and loT soil moisture telemetry to cut water waste by 65%.',
    heroImage: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&w=1200&q=80',
    keyBenefits: [
      'Cuts farm water consumption by 50% to 65% compared to flood irrigation',
      'Zero fuel costs using high-efficiency MPPT solar pumping arrays',
      'Direct root-zone nutrient delivery prevents evaporation and weed proliferation',
      'Extended 10-year UV-stabilized virgin polyethylene component lifespan'
    ],
    technicalSpecs: [
      { label: 'Water Savings', value: 'Up to 65% reduction per hectare' },
      { label: 'Energy Source', value: 'Direct Solar PV + Hybrid Grid/Battery Ready' },
      { label: 'Drip Uniformity', value: '95%+ Emission Uniformity (EU)' },
      { label: 'Automation', value: 'Soil tension trigger & mobile schedule alerts' }
    ],
    impactMetric: { value: '62%', label: 'Water Saved per Season per Hectare' },
    cropsSupported: ['Mango Orchards', 'Dragonfruit', 'High-density Banana', 'Cashew Groves', 'Vegetables']
  },
  {
    id: 'certified-seeds',
    title: 'Certified Resilient Seeds & Heirloom Genetics',
    khmerTitle: 'ពូជដំណាំសរីរាង្គ និងពូជដែលធន់នឹងអាកាសធាតុ',
    tagline: 'High-germination, non-GMO, drought and flood tolerant crop varieties tailored for Cambodian soil.',
    iconName: 'Trees',
    description: 'The foundation of sustainable yield begins with genetics. We breed and distribute certified organic, pure-strain heirloom seeds—including GI-recognized fragrant rice, premium pepper cuttings, and tropical open-pollinated vegetable seeds with 98% germination rates.',
    heroImage: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1200&q=80',
    keyBenefits: [
      'Certified Non-GMO and rigorously tested for seed-borne fungal pathogens',
      'Bred specifically for Southeast Asian monsoon cycles and dry-spell resilience',
      'High market value crop profiles prized by international organic buyers',
      'Includes seedling starter inoculation kit with beneficial Trichoderma'
    ],
    technicalSpecs: [
      { label: 'Germination Rate', value: '> 95% certified lab standard' },
      { label: 'Purity Level', value: '99.8% genetic purity' },
      { label: 'Treatment', value: '100% Organic botanical coating' },
      { label: 'Origin', value: 'Local Battambang, Kampot & certified regional breeding labs' }
    ],
    impactMetric: { value: '98%', label: 'Certified Seed Field Germination Rate' },
    cropsSupported: ['Jasmine Phka Rumduol', 'Organic Sweet Corn', 'Bird-Eye Chili', 'Yardlong Bean', 'Mustard Greens']
  },
  {
    id: 'agronomy-testing',
    title: 'Comprehensive Agronomy, Soil Lab & Drone Telemetry',
    khmerTitle: 'ការវិភាគដីក្នុងមន្ទីរពិសោធន៍ និងបច្ចេកវិទ្យាកសិកម្ម',
    tagline: 'Precision field diagnostics, on-site soil chemistry testing, and expert agronomist field visits.',
    iconName: 'Activity',
    description: 'Farming is precise science. Our mobile lab units and licensed agronomists provide full N-P-K-pH-EC-organic matter testing across all 25 Cambodian provinces, accompanied by multispectral drone aerial health maps and customized crop fertility calendars.',
    heroImage: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80',
    keyBenefits: [
      'Fast 48-hour turn-around soil health diagnostic reports',
      'Customized fertilizer recipe saving up to $180/ha in wasted inputs',
      'Dedicated field agronomist phone and on-farm advisory support',
      'Drone NDVI maps identifying water stress and pest hotspots early'
    ],
    technicalSpecs: [
      { label: 'Parameters Analyzed', value: 'pH, EC, Organic Carbon, N, P, K, Ca, Mg, Micro-elements' },
      { label: 'Mapping Tech', value: 'NDVI Multispectral Drone 2cm/pixel resolution' },
      { label: 'Field Coverage', value: 'All 25 Cambodian Provinces & Border Ag-zones' },
      { label: 'Report Format', value: 'Khmer & English with actionable visual guides' }
    ],
    impactMetric: { value: '12,500+', label: 'Soil Samples Analyzed & Farms Optimized' },
    cropsSupported: ['All Commercial & Smallholder Crops']
  }
];

export const PRODUCTS_CATALOG: Product[] = [
  {
    id: 'prod-bio-humic',
    name: 'SreMeas TerraBio™ Humic Soil Revitalizer',
    khmerName: 'ជីកែលម្អដី ស្រែមាស ថេរ៉ាប៊ីអូ',
    category: 'soil-conditioners',
    categoryLabel: 'Soil Conditioner',
    tagline: 'Concentrated natural humate & fulvic acid complex for soil carbon rebuilding.',
    description: 'Premium leonardite-derived humic and fulvic organic matrix designed to break down compacted clay, increase soil CEC, and unlock trapped minerals for root uptake.',
    fullDetails: 'SreMeas TerraBio™ is formulated for soils depleted by decades of synthetic fertilization. Its rich molecular structure buffers soil pH, enhances water retention capacity in sandy soils, and provides the essential carbon substrates required for beneficial aerobic microbes.',
    activeIngredients: ['Potassium Humate (85%)', 'Fulvic Acid (15%)', 'Organic Carbon (52%)', 'Natural Trace Boron & Zinc'],
    benefits: ['Rebuilds topsoil structure', 'Enhances moisture retention by 40%', 'Reduces fertilizer runoff', 'Boosts root mass by 3x'],
    dosage: '3 - 5 kg per Hectare (drip fertigation or broadcast pre-planting)',
    suitableCrops: ['Rice Paddy', 'Pepper Vines', 'Fruit Orchards', 'Cassava', 'Vegetables'],
    certifications: ['USDA Organic', 'EU Organic', 'ECOCERT'],
    packagingSizes: ['1 kg Foil Bag', '5 kg Pail', '25 kg Sack'],
    priceEstimate: '$18 - $75',
    image: 'https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=800&q=80',
    badge: 'Bestseller',
    rating: 4.9,
    reviewsCount: 184,
    inStock: true,
    featured: true
  },
  {
    id: 'prod-rhizo-grow',
    name: 'SreMeas BioFlora™ Micro-Stimulant Pro',
    khmerName: 'ជីបំប៉នស្លឹក និងឫស ជីវសាស្រ្ត ស្រែមាសប៊ីអូផ្លូរ៉ា',
    category: 'bio-fertilizers',
    categoryLabel: 'Bio-Stimulant',
    tagline: 'Fermented marine kelp & active peptide foliar nutrition for lush growth.',
    description: 'Enzymatically extracted cold-water seaweed enriched with 18 plant-derived L-amino acids, natural auxins, and cytokinins to trigger vigorous vegetative development.',
    fullDetails: 'SreMeas BioFlora™ triggers rapid cellular division and chlorophyll synthesis during critical vegetative growth and pre-flowering stages. Proven to prevent flower abortion in fruit trees and expand grain size in fragrant rice paddies.',
    activeIngredients: ['Ascophyllum Nodosum Kelp Extract (30%)', 'Free L-Amino Acids (20%)', 'Organic Nitrogen (6%)', 'Chelated Potassium (8%)'],
    benefits: ['Triggers heavy flowering & fruit set', 'Dramatically improves drought/heat tolerance', 'Accelerates post-transplant recovery', 'Enhances leaf gloss and photosynthetic rate'],
    dosage: '25 - 40 ml per 20 Liters of water (foliar spray every 10-14 days)',
    suitableCrops: ['Mango', 'Durian', 'Kampot Pepper', 'Melon', 'Leafy Greens'],
    certifications: ['USDA Organic', 'EU Organic', 'CamGAP'],
    packagingSizes: ['500 ml Bottle', '1 Liter Bottle', '5 Liter Can'],
    priceEstimate: '$12 - $48',
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=80',
    badge: 'High Efficacy',
    rating: 4.8,
    reviewsCount: 142,
    inStock: true,
    featured: true
  },
  {
    id: 'prod-neem-shield',
    name: 'SreMeas NeemPro™ Botanical Pest Matrix',
    khmerName: 'ថ្នាំកម្ចាត់សត្វល្អិតធម្មជាតិ ស្រែមាស ពីគ្រាប់ស្តៅ',
    category: 'organic-protection',
    categoryLabel: 'Organic Protection',
    tagline: 'High-potency cold-pressed Azadirachtin organic bio-pesticide.',
    description: 'Broad-spectrum botanical pesticide extracted from premium organic neem seeds. Disrupts insect feeding, hormone shedding, and egg reproduction without toxic residues.',
    fullDetails: 'Unlike synthetic organophosphates that destroy all insect life, SreMeas NeemPro™ selectively repels and stops piercing-sucking insect pests (thrips, whiteflies, brown planthoppers, aphids) while remaining harmless to predatory ladybugs, earthworms, and honeybees.',
    activeIngredients: ['Cold-pressed Azadirachtin A & B (10,000 ppm)', 'Pure Neem Limonoids (15%)', 'Organic Saponin Emulsifier'],
    benefits: ['Zero days pre-harvest interval', 'No chemical burn on delicate flowers', 'Prevents pesticide resistance', 'Safe for field workers and farm animals'],
    dosage: '30 - 50 ml per 20 Liters of water (spray at dusk or early dawn)',
    suitableCrops: ['Export Jasmine Rice', 'Chili', 'Tomatoes', 'Cucumbers', 'Kampot Pepper'],
    certifications: ['USDA Organic', 'EU Organic', 'ECOCERT'],
    packagingSizes: ['250 ml', '1 Liter', '5 Liter'],
    priceEstimate: '$14 - $55',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    badge: 'Eco Safe',
    rating: 4.9,
    reviewsCount: 208,
    inStock: true,
    featured: true
  },
  {
    id: 'prod-tricho-guard',
    name: 'SreMeas TrichoShield™ Bio-Fungicide',
    khmerName: 'ទ្រីកូឌែម៉ា ស្រែមាស ការពារជំងឺផ្សិតឫស និងដើម',
    category: 'organic-protection',
    categoryLabel: 'Bio-Fungicide',
    tagline: 'Beneficial living fungus antagonist that eliminates root rot and damping-off.',
    description: 'Pure spore culture of Trichoderma harzianum and Trichoderma viride. Colonizes root zones to parasitize pathogenic fungi like Phytophthora, Fusarium, and Rhizoctonia.',
    fullDetails: 'SreMeas TrichoShield™ produces chitinases and glucanases that digest destructive fungal cell walls. It establishes a protective microbial shield around seedling taproots, preventing black stem disease in pepper vines and neck blast in rice paddies.',
    activeIngredients: ['Trichoderma harzianum & T. asperellum (2 x 10^9 CFU/g)', 'Organic carrier medium', 'Spore germination booster'],
    benefits: ['Prevents devastating quick wilt in pepper', 'Eliminates damping-off in vegetable nurseries', 'Permanent rhizosphere protection', 'Secretes plant-growth promoting factors'],
    dosage: '50g per 20L water for seedling dip, or 2kg/ha mixed into organic compost',
    suitableCrops: ['Kampot Pepper', 'Watermelon', 'Dragonfruit', 'Seedling Trays', 'Durian'],
    certifications: ['USDA Organic', 'EU Organic', 'CamGAP'],
    packagingSizes: ['500g Pouch', '1kg Bag', '10kg Tub'],
    priceEstimate: '$9 - $70',
    image: 'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=800&q=80',
    badge: 'Certified Organic',
    rating: 5.0,
    reviewsCount: 96,
    inStock: true,
    featured: false
  },
  {
    id: 'prod-smart-drip-kit',
    name: 'SreMeas SolarDrop™ 1-Hectare Precision Drip Package',
    khmerName: 'កញ្ចប់ប្រព័ន្ធស្រោចស្រពដំណក់ទឹកសូឡា ស្រែមាស ១ហិកតា',
    category: 'smart-irrigation',
    categoryLabel: 'Smart Irrigation',
    tagline: 'Complete turn-key solar water pump, filtration, and pressure-compensating drip kit.',
    description: 'Engineered for tropical orchards and vegetable beds. Delivers water and liquid bio-fertilizer directly to root clusters with 95% efficiency, zero fuel bills, and automated timing.',
    fullDetails: 'Each kit includes high-capacity solar monocrystalline panels, DC brushless submersible pump, disc filter station, UV-resistant main line, pressure-compensating button drippers, and a Venturi fertilizer injector. Complete with on-site installation support by SreMeas Chamkalue Branch technicians.',
    activeIngredients: ['Virgin UV-stabilized Polyethylene', 'Brass Gate Valves', 'Solar MPPT Controller'],
    benefits: ['Cuts irrigation water use by 60%', 'Zero ongoing monthly diesel or electricity cost', 'Uniform yield across entire orchard', 'Includes 2-year warranty and free field tuning'],
    dosage: '1 complete kit covers 1.0 to 1.5 Hectares of orchard/vegetable farm',
    suitableCrops: ['Mango', 'Banana', 'Cashew', 'Passionfruit', 'Greenhouses'],
    certifications: ['Non-GMO'],
    packagingSizes: ['Complete 1-Ha Kit', '2-Ha Expandable Unit', 'Community 5-Ha System'],
    priceEstimate: '$850 - $2,400',
    image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=800&q=80',
    badge: 'Turnkey Solution',
    rating: 4.9,
    reviewsCount: 68,
    inStock: true,
    featured: true
  },
  {
    id: 'prod-seed-jasmine-rumduol',
    name: 'SreMeas Certified Organic Phka Rumduol Paddy Seed (F1)',
    khmerName: 'ពូជស្រូវផ្ការំដួលសរីរាង្គ ស្រែមាស សុទ្ធកម្រិត១',
    category: 'certified-seeds',
    categoryLabel: 'Certified Seed',
    tagline: 'World-championship winning Cambodian fragrant rice seed, 99.8% genetic purity.',
    description: 'Officially certified organic foundation seed stock of Cambodia’s iconic Phka Rumduol aromatic long-grain rice. High germination rate, lodging-resistant, and intensely fragrant.',
    fullDetails: 'Harvested from dedicated organic seed multiplication farms and distributed by SreMeas Chamkalue Branch. Rigorously cleaned, graded, and treated with organic bio-protective film to ensure uniform seedling emergence and heavy panicle weight.',
    activeIngredients: ['Certified Oryza sativa (Phka Rumduol)', 'Biological Seed Coating with Trichoderma'],
    benefits: ['98%+ Field germination rate', 'Top tier export market price premium', 'High milling yield with low broken grain ratio', 'Strong natural tolerance to flood immersion'],
    dosage: '40 - 50 kg per Hectare for drum seeder / machine transplanting',
    suitableCrops: ['Wet Season Lowland Paddy', 'Organic Export Clusters'],
    certifications: ['USDA Organic', 'EU Organic', 'CamGAP'],
    packagingSizes: ['25 kg Sealed Bag', '50 kg Jute Sack'],
    priceEstimate: '$28 - $52',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    badge: 'GI Certified',
    rating: 5.0,
    reviewsCount: 310,
    inStock: true,
    featured: true
  },
  {
    id: 'prod-biochar-compost',
    name: 'SreMeas TerraCarbon™ Activated Biochar Compost',
    khmerName: 'ជីកំប៉ុសជីវកាបូន ស្រែមាស ថេរ៉ាកាបូន',
    category: 'soil-conditioners',
    categoryLabel: 'Soil Conditioner',
    tagline: 'Pyrolyzed rice husk biochar pre-charged with beneficial microbes and vermicompost.',
    description: 'Permanent soil amendment providing porous micro-homes for beneficial mycorrhizae, dramatically increasing water retention and preventing soil acidification.',
    fullDetails: 'Produced from sustainably sourced agricultural byproducts using clean low-emission pyrolysis. Pre-inoculated with worm castings (vermicompost) and beneficial fungi so it actively feeds your soil from day one without nutrient lockup.',
    activeIngredients: ['Activated Carbonized Biochar (60%)', 'Organic Vermicompost (30%)', 'Natural Rock Phosphate (10%)'],
    benefits: ['Permanently remediates acidic soils (raises pH from 4.2 to 6.2)', 'Locks carbon into soil for 100+ years', 'Cuts irrigation frequency in sandy soils by half', 'Increases fertilizer efficiency'],
    dosage: '500 kg - 1,000 kg per Hectare during initial land preparation',
    suitableCrops: ['All Fruit Trees', 'Pepper Plantations', 'Vegetable Beds', 'Nurseries'],
    certifications: ['USDA Organic', 'EU Organic', 'ECOCERT'],
    packagingSizes: ['20 kg Bag', '500 kg Bulk Tote'],
    priceEstimate: '$15 - $220',
    image: 'https://images.unsplash.com/photo-1585336261026-7f0980c55f13?auto=format&fit=crop&w=800&q=80',
    badge: 'Soil Fixer',
    rating: 4.8,
    reviewsCount: 75,
    inStock: true,
    featured: false
  },
  {
    id: 'prod-organic-kampot-pepper',
    name: 'SreMeas Estate Organic Kampot Black & Red Pepper',
    khmerName: 'ម្រេចកំពតសរីរាង្គ ស្រែមាស ខ្មៅ និងក្រហម គុណភាពខ្ពស់',
    category: 'organic-harvest',
    categoryLabel: 'Organic Harvest',
    tagline: 'World-renowned Protected Geographical Indication (PGI) organic peppercorns.',
    description: 'Hand-picked, sun-dried, and vacuum-sealed directly from model organic regenerative pepper farms. Intense floral bouquet and lingering warm spice.',
    fullDetails: 'Cultivated exclusively with SreMeas biological humates, neem IPM pest management, and pure mountain spring water. Certified 100% pesticide-free and chemical-free for gourmet export.',
    activeIngredients: ['100% Certified Organic Piper nigrum (Kampot PGI)'],
    benefits: ['Export-grade premium sorting (>550 g/L bulk density)', 'Full traceability from farm block to jar', 'Fair Trade and community profit-sharing supported'],
    dosage: 'Culinary grade / bulk export packing',
    suitableCrops: ['Culinary & Agro-Processing'],
    certifications: ['USDA Organic', 'EU Organic', 'ECOCERT', 'CamGAP'],
    packagingSizes: ['100g Glass Jar', '500g Vacuum Pouch', '5kg Export Box'],
    priceEstimate: '$8 - $95',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    badge: 'PGI Certified',
    rating: 5.0,
    reviewsCount: 420,
    inStock: true,
    featured: true
  }
];

export const FARMER_STORIES: FarmerStory[] = [
  {
    id: 'story-1',
    farmerName: 'Sokha & Chantrea Meas',
    location: 'Bavel District, Battambang',
    province: 'Battambang',
    cropType: 'Organic Phka Rumduol Fragrant Rice',
    farmSize: '4.5 Hectares',
    transitionYear: '2022 (3 years organic)',
    quote: 'Transitioning to SreMeas biological fertilizers reduced our input costs by 45% while our paddy yield rose from 3.2 tons to 4.6 tons per hectare. We now export at premium rates.',
    story: 'For ten years, the Meas family struggled with increasing chemical fertilizer costs and hard, compacted soil that dried out within days of rainfall. Working with SreMeas Chamkalue Branch agronomists, they introduced TerraBio humates and BioFlora micro-stimulants. Within two seasons, earthworms returned to the paddies, and their grain attained certified organic export status.',
    yieldIncrease: '+43.7%',
    costReduction: '-45%',
    soilHealthGain: 'pH improved from 4.6 to 6.2',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    certification: 'EU & USDA Organic Certified'
  },
  {
    id: 'story-2',
    farmerName: 'Vannak Heng',
    location: 'Chamkar Leu / Tuek Chhou',
    province: 'Kampong Cham / Kampot',
    cropType: 'Organic Kampot Pepper & Durian',
    farmSize: '2.8 Hectares (1,800 Vines)',
    transitionYear: '2021 (4 years organic)',
    quote: 'Quick wilt and root-knot nematodes nearly destroyed 400 of my pepper vines. SreMeas TrichoShield and neem matrix saved my plantation without a single chemical drop.',
    story: 'Heng was on the verge of abandoning his ancestral pepper plantation due to fungal root rot. SreMeas Chamkalue Branch deployed a mobile soil testing kit and designed a custom biological protocol using Trichoderma and biochar mulching. Today, his vines boast lush, dark-green foliage and average 3.8 kg of dried peppercorns per post.',
    yieldIncrease: '+38.5%',
    costReduction: '-35%',
    soilHealthGain: 'Zero nematode root galling',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    certification: 'PGI Kampot & ECOCERT'
  },
  {
    id: 'story-3',
    farmerName: 'Bopha Chea & Cooperative',
    location: 'Puok District, Siem Reap',
    province: 'Siem Reap',
    cropType: 'Climate-Smart Keo Romeat Mango & Greenhouse Greens',
    farmSize: '12 Hectares Cooperative',
    transitionYear: '2023 (2 years organic)',
    quote: 'The solar drip irrigation package solved our dry-season water crisis. We run our entire 12-hectare drip line on sunlight and zero diesel fuel.',
    story: 'Siem Reap’s long dry spell previously forced the cooperative to spend over $600 monthly on diesel generator pumping. SreMeas Chamkalue Branch designed and commissioned a central solar submersible hydro-station with precision drip lines. Mango fruit drop dropped by 70%, and water consumption was cut in half.',
    yieldIncrease: '+52.0%',
    costReduction: '-62% (Fuel + Labor)',
    soilHealthGain: 'Organic Carbon +2.8%',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    certification: 'CamGAP & Fair Trade'
  }
];

export const CROP_PROFILES: CropProfile[] = [
  {
    id: 'crop-rice',
    name: 'Fragrant Jasmine Rice (Phka Rumduol)',
    khmerName: 'ស្រូវផ្ការំដួល',
    icon: '🌾',
    typicalSeason: 'Wet Season (May - Dec)',
    waterNeed: 'High',
    commonPests: ['Brown Planthopper', 'Stem Borer', 'Rice Blast Fungus'],
    recommendedKit: ['Certified Organic Phka Rumduol Seed', 'SreMeas TerraBio™', 'SreMeas NeemPro™', 'SreMeas BioFlora™'],
    avgYieldPerHa: '3.0 - 3.4 Tons/Ha (Conventional)',
    potentialOrganicYield: '4.5 - 5.2 Tons/Ha (SreMeas Protocol)',
    estimatedCostSavingPct: 42
  },
  {
    id: 'crop-pepper',
    name: 'Kampot Pepper (Black/Red/White)',
    khmerName: 'ម្រេចកំពត',
    icon: '🌿',
    typicalSeason: 'Perennial (Harvest Jan - May)',
    waterNeed: 'Moderate',
    commonPests: ['Quick Wilt (Phytophthora)', 'Root-Knot Nematode', 'Thrips'],
    recommendedKit: ['SreMeas TrichoShield™', 'SreMeas TerraCarbon™ Biochar', 'SreMeas BioFlora™ Seaweed', 'SreMeas NeemPro™'],
    avgYieldPerHa: '2.2 kg/post (Conventional)',
    potentialOrganicYield: '3.6 - 4.2 kg/post (SreMeas Protocol)',
    estimatedCostSavingPct: 38
  },
  {
    id: 'crop-mango',
    name: 'Keo Romeat Export Mango',
    khmerName: 'ស្វាយកែវរមៀត',
    icon: '🥭',
    typicalSeason: 'Two Flushes (Nov-Jan / Mar-May)',
    waterNeed: 'Moderate',
    commonPests: ['Fruit Fly (Bactrocera)', 'Anthracnose', 'Flower Thrips'],
    recommendedKit: ['SreMeas SolarDrop™ Precision Drip', 'SreMeas BioFlora™ Pro', 'SreMeas TerraBio™ Humic', 'SreMeas NeemPro™ Extract'],
    avgYieldPerHa: '12 - 15 Tons/Ha (Conventional)',
    potentialOrganicYield: '18 - 22 Tons/Ha (High Grade Export)',
    estimatedCostSavingPct: 48
  },
  {
    id: 'crop-cashew',
    name: 'Highland M23 / M10 Cashew',
    khmerName: 'គ្រាប់ស្វាយចន្ទី',
    icon: '🌰',
    typicalSeason: 'Dry Season Harvest (Feb - May)',
    waterNeed: 'Low',
    commonPests: ['Mirid Bug (Helopeltis)', 'Shoot Borer', 'Dieback Fungus'],
    recommendedKit: ['SreMeas TerraBio™ Carbon', 'SreMeas TrichoShield™', 'SreMeas BioFlora™ Amino Spray'],
    avgYieldPerHa: '1.4 - 1.8 Tons/Ha',
    potentialOrganicYield: '2.5 - 3.1 Tons/Ha',
    estimatedCostSavingPct: 35
  },
  {
    id: 'crop-vegetables',
    name: 'Organic Greenhouse & Open Vegetables',
    khmerName: 'បន្លែសរីរាង្គចម្រុះ',
    icon: '🥬',
    typicalSeason: 'Year-round cycles (35-65 days)',
    waterNeed: 'Moderate',
    commonPests: ['Diamondback Moth', 'Flea Beetle', 'Damping-Off'],
    recommendedKit: ['SreMeas TerraCarbon™ Biochar', 'SreMeas SolarDrop™ Drip Kit', 'SreMeas NeemPro™', 'SreMeas BioFlora™'],
    avgYieldPerHa: '8.0 Tons/Ha per cycle',
    potentialOrganicYield: '12.5 Tons/Ha per cycle (Continuous)',
    estimatedCostSavingPct: 55
  }
];

export const ADVISORY_GUIDES: AdvisoryGuide[] = [
  {
    id: 'guide-soil-health',
    title: 'Restoring Acidic Sandy Soil in Cambodian Lowlands: A 3-Stage Guide',
    category: 'Soil Health',
    readTime: '6 min read',
    publishedDate: 'Aug 24, 2026',
    author: 'Dr. Kiri Somaly',
    authorRole: 'Chief Soil Agronomist, SreMeas Chamkalue Branch',
    excerpt: 'Decades of heavy chemical NPK application have driven soil pH below 4.5 across many provinces. Learn how activated humates and biochar re-establish microbial flora and cation exchange.',
    content: [
      'Understand the Acid Trap: When chemical nitrogen is applied excessively in tropical rains, soil acidification accelerates, locking aluminum and locking out phosphorus.',
      'Stage 1: Base Remediating with Biochar & Natural Carbonized Minerals.',
      'Stage 2: Biological Inoculation with Trichoderma and mycorrhizal fungi.',
      'Stage 3: Maintenance via humic chelation and organic foliar stimulants.'
    ],
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'guide-ipm-rice',
    title: 'Managing Brown Planthopper & Stem Borer Without Synthetic Toxins',
    category: 'Pest Management',
    readTime: '8 min read',
    publishedDate: 'Aug 12, 2026',
    author: 'Vireak Chan',
    authorRole: 'Senior IPM Specialist',
    excerpt: 'Discover the natural lifecycle disruption technique using Azadirachtin botanical concentrates combined with natural predator habitat conservation on paddy bunds.',
    content: [
      'Ecological Balance on Bunds: Planting nectar-producing flowering borders to foster predatory mirid bugs and spiders.',
      'Timing the Botanical Neem Application: Spraying during early instar nymph emergence.',
      'Water Level Manipulation: Brief water draining to disrupt planthopper breeding.'
    ],
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'guide-solar-irrigation',
    title: 'Sizing Solar Pumping & Drip Lines for 2 to 10 Hectare Fruit Orchards',
    category: 'Irrigation Tech',
    readTime: '5 min read',
    publishedDate: 'Jul 30, 2026',
    author: 'Eng. Piseth Seng',
    authorRole: 'Head of Agro-Hydraulics',
    excerpt: 'A practical calculation model for Cambodian solar irradiance levels, well depth head loss, and pressure-compensating dripper layout for mango, durian, and cashew.',
    content: [
      'Peak Sun Hour Math: Sizing PV capacity for 4.8 peak sunshine hours in dry season.',
      'Pressure Compensation: Why PC drippers prevent water starvation on sloping terrain.',
      'Fertigation Injector Integration: Running liquid organic nutrition through the mainline seamlessly.'
    ],
    image: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&w=800&q=80'
  }
];

export const IMPACT_METRICS = [
  {
    number: '48,500+',
    label: 'Hectares Regenerated',
    subtext: 'Farmland transitioned to certified organic and bio-sustainable practices across 25 provinces.'
  },
  {
    number: '12,400+',
    label: 'Farming Families Empowered',
    subtext: 'Smallholders and commercial estates experiencing higher profits and healthier soil.'
  },
  {
    number: '-58%',
    label: 'Synthetic Chemical Reduction',
    subtext: 'Over 1,800 tons of toxic pesticides and chemical nitrates kept out of water systems.'
  },
  {
    number: '14.2M m³',
    label: 'Freshwater Conserved',
    subtext: 'Saved through solar-powered precision micro-drip and smart moisture management.'
  }
];
