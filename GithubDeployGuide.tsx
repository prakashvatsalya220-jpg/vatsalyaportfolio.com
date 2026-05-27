import { ResearchProject, SkillItem, MarketNode } from '../types';

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'proj-darkstore-winwin',
    title: 'Dark Stores + Farmers: India\'s Biggest Win-Win Supply Chain',
    sector: 'Q-Commerce & AgTech Logistics',
    summary: 'A blueprint establishing how India\'s Quick Commerce expansion at 45% CAGR can bypass the traditional 4-6 middleman layers to directly source from local village micro-processing units, saving stores 15-25% in supply costs while raising farmer margins 3-4x.',
    background: 'With Indian quick commerce moving into Tier 2 and Tier 3 cities, they face high logistical costs from distant wholesale hubs. Sourcing directly from FPOs within 30km of future dark store nodes solves local unit economics and rural farm distress simultaneously.',
    methodology: [
      'Econometric modeling of unit economics under traditional APMC mandi versus direct-to-FPO procurement channels.',
      'Logistical routing simulation across Tier 2 jurisdictions to optimize cold cluster co-location limits.',
      'Comparison matrix mapping China\'s instant retail warehouses (50,000+ hubs) against potential Indian integration paths.'
    ],
    sampleSize: '2,525 current active Indian dark stores mapped against primary FPO production corridors',
    marketSizeCurrent: '$51.9 Billion Agri Exports (2025)',
    marketSizeFuture: '$100.0 Billion target by 2030',
    cagr: '45.0% Quick Commerce YoY',
    timeframe: '2025 - 2030',
    geographicFocus: 'India (Expanding into Tier 2 & Tier 3 Cities)',
    segments: [
      { name: 'Makhana (Bihar Hub)', share: 90, growth: '+20% YoY', color: '#10b981' },
      { name: 'Jeera (Rajasthan/Gujarat)', share: 70, growth: '+15% YoY', color: '#3b82f6' },
      { name: 'Amla (UP/MP)', share: 80, growth: '+25% YoY', color: '#ec4899' },
      { name: 'Arhar Dal (MP/Maharashtra)', share: 65, growth: '+12% YoY', color: '#f59e0b' },
      { name: 'Other Value-Added crops', share: 50, growth: '+10% YoY', color: '#6b7280' }
    ],
    keyInsights: [
      'The traditional value chain extracts up to 67-90% of final consumer expenditure into 4-6 layers of non-productive middlemen.',
      'Co-locating village micro-processing units with dark stores on panchayat lands is subsidizable up to 70% under the PMFME scheme.',
      'While China built a $137B instant retail framework, they never integrated direct farmer ownership of the supply chain. India has the geographic density to solve both.'
    ],
    icon: 'Zap'
  },
  {
    id: 'proj-valueadd-multiplier',
    title: 'The Processing Gap: From Raw Exporter to Value-Addition Powerhouse',
    sector: 'Agtech & Macro-Economics',
    summary: 'An empirical examination of India\'s agricultural processing quotient, demonstrating why processing only 17% of exported output limits revenue, and charting the value-added path to a $300 Billion export tier by 2040.',
    background: 'India produces a world-record 357.7 MMT of food grain but exports only $51.9B in value. Raw turmeric at ₹100/kg yields minimal profit, whereas curcumin extract (95%) commands up to ₹8,000/kg—representing an elite 25-66x value multiplier.',
    methodology: [
      'Comparative processing intensity analysis (India 17% vs China 50% vs EU 70%+).',
      'Unit economic stress test modeling price-gaps for top 5 underutilized regional Cash Crops.',
      'Elasticity modeling of export demand curves against internationally certified chemical extracts.'
    ],
    sampleSize: 'Production statistics across 15 agricultural sectors tracked via NABCONS 2022 & APEDA databases',
    marketSizeCurrent: '$51.9 Billion (FY25 Baseline)',
    marketSizeFuture: '$320.0 Billion Target (2040)',
    cagr: '23.5% CAGR on Value-Add Sector',
    timeframe: '2025 - 2040',
    geographicFocus: 'Global Export corridors (EU, East Asia, North America)',
    segments: [
      { name: 'Curcumin Extract (from Turmeric)', share: 55, growth: '66x Multiplier', color: '#10b981' },
      { name: 'Organic Jaggery (from Sugarcane)', share: 30, growth: '40x Multiplier', color: '#3b82f6' },
      { name: 'Protein Isolate (from Pulses)', share: 20, growth: '20x Multiplier', color: '#ec4899' },
      { name: 'Tomato Paste (from Tomato)', share: 15, growth: '16x Multiplier', color: '#f59e0b' }
    ],
    keyInsights: [
      'By processing just 30% more of India\'s core crops, incremental export revenues expand by $20-31 Billion annually without requiring a single additional hectare of farmland.',
      'The chief bottleneck of Indian food manufacturing is poor primary farm storage; cereals and grains suffer a ₹1,52,787 crore ($17.7B) annual waste due to cold-chain deficits.',
      'Achieving international standard compliance unlocks access to high-end Western organic supermarkets where premiums sit up to 40% higher than bulk raw indices.'
    ],
    icon: 'TrendingUp'
  },
  {
    id: 'proj-policy-blueprint',
    title: 'National Policy Blueprint: 5 Unified Structural Government Actions',
    sector: 'Public Policy & Fiscal Strategy',
    summary: 'A unified economic policy model connecting PMFME, GatiShakti, FPO Mission, e-NAM, and ODOP to establish an integrated supply chain centered on dark stores as anchor food buyers.',
    background: 'Rather than introducing expensive new subsidies, this fiscal framework coordinates existing fragmented ministries to unlock immediate commercial viability for cooperative farming models.',
    methodology: [
      'Public fiscal flow analysis modeling government capital investment ROI (₹30,000 Cr delivering ₹1,13,000 Cr+ in annual returns).',
      'Structural stress testing of credit advance mechanisms tied to FPO forward supply contracts.',
      'Legislative review of operating license models to incentivize regional dark store sourcing quotas.'
    ],
    sampleSize: 'All 600 administrative districts of India mapped by production capacity',
    marketSizeCurrent: '₹30,000 Cr Public Outlay',
    marketSizeFuture: '₹1,50,000 Cr+ Annual Return',
    cagr: '5:1 Fiscal Benefit Ratio',
    timeframe: '2026 - 2033',
    geographicFocus: 'All India (600 Districts)',
    segments: [
      { name: 'FPO Warehousing & Cold Chain', share: 40, growth: 'PM GatiShakti', color: '#3b82f6' },
      { name: 'Village Micro-Processing Centers', share: 26, growth: 'PMFME Fast Track', color: '#10b981' },
      { name: 'GI Tagging & Organic Brand Outplay', share: 18, growth: 'ODOP Integration', color: '#ec4899' },
      { name: 'e-NAM Digital Trade Infrastructure', share: 16, growth: 'UPI Integration', color: '#f59e0b' }
    ],
    keyInsights: [
      'A ₹30,000 Cr national layout represents less than what India pays for raw fertilizer subsidies in a single calendar month.',
      'Mandating a 25-30% local FPO sourcing quota for Tier 2/3 dark store operating licenses creates a zero-cost demand signal.',
      'Transitioning FPOs to digital identities linked to GSTIN allows banks to extend crop loans against forward contracts instead of physical land deeds.'
    ],
    icon: 'Activity'
  },
  {
    id: 'proj-teleperformance-logistics',
    title: 'Global Cold-Chain, Last-Mile Routing & Enterprise Logistics (Teleperformance - UPS Axis)',
    sector: 'Enterprise Supply-Chain & Logistics',
    summary: 'An active operational blueprint displaying hands-on logistics dispatch, medical courier routing, last-mile access node optimization, and SWOT insights of global carrier performance metrics (UPS vs. FedEx).',
    background: 'Managing mission-critical operations and logistics client relations for a global fortune-50 logistics titan, handling 50+ medical manufacturers, customs duties clearance, and massive regional claims disputes with 99.2% partner retention.',
    methodology: [
      'Customer shipping profile audit mapping regional constraints against freight options to lower shipping expensiveness.',
      'Regulatory cold-chain parameter checks for international shipment of active prescription drugs and med-tech instruments.',
      'Geographic access-point co-location mapping to link rural countryside small businesses directly with carrier warehouses.'
    ],
    sampleSize: '50+ medical companies, 100+ critical cargo claims, and regional last-mile integration nodes',
    marketSizeCurrent: '$140 Billion Express Sector',
    marketSizeFuture: '$198 Billion Forecast (2028)',
    cagr: '99.2% CX Retention',
    timeframe: '2025 - Present',
    geographicFocus: 'US, International Freight Channels & Regional Warehousing',
    segments: [
      { name: 'Medical/Biotech Shipments', share: 45, growth: 'Priority Air', color: '#10b981' },
      { name: 'SME Countryside Access-Points', share: 25, growth: 'Last-Mile', color: '#3b82f6' },
      { name: 'Customs, Duties & Duties Taxes', share: 18, growth: 'International', color: '#ec4899' },
      { name: 'Freight Claims & Dispute Resolution', share: 12, growth: 'Claims Hub', color: '#f59e0b' }
    ],
    keyInsights: [
      'Cold Chain Med-Tech: Orchestrated express domestic and global logistics pipelines for 50+ medical equipment and pharmaceutical manufacturers, reducing route bottlenecks.',
      'Countryside Access Expansion: Redesigned countryside retail dispatch frameworks, successfully onboarding small storefronts onto carrier Access Point programs to raise local delivery velocity.',
      'Financial & Customs Compliance: Applied expert tariff, export duties, and customs tax calculations to streamline transit entry and prevent delays across cross-border freight routes.',
      'Dispute & Claim Management: Managed 100+ critical freight and volume-rate damage disputes, executing deep post-incident diagnostic research to retain high-value accounts.'
    ],
    icon: 'Truck'
  }
];

export const SKILLS_MATRIX: SkillItem[] = [
  // Quantitative
  {
    name: 'Value-Chain Modeling',
    category: 'Quantitative',
    level: 5,
    description: 'Specialization in analyzing cost-escalation structures, middleman gross margins, and customer price-dispersions across retail, quick-commerce, and traditional wholesale channels.',
    tags: ['Unit Economics', 'APMC Auditing', 'Margin Extraction', 'Cost Optimization']
  },
  {
    name: 'Macro-Forecasting',
    category: 'Quantitative',
    level: 5,
    description: 'Expertise in modeling crop yields, export targets, and logistic capacities to build 15-year national food security blueprints.',
    tags: ['ARIMA Projections', 'Supply Elasticity', 'Capital ROI Analysis', 'Macro-Economic Trends']
  },
  {
    name: 'Statistical Sampling',
    category: 'Quantitative',
    level: 4,
    description: 'Designing data collection programs over farmer cooperatives and retail networks, ensuring robust demographic representation.',
    tags: ['Double-Blind Surveys', 'FPO Cohorts', 'Confidence Intervals', 'Linear Regression']
  },

  // Qualitative
  {
    name: 'Agrarian Policy Analysis',
    category: 'Qualitative',
    level: 5,
    description: 'Translating complex agricultural subsidies (PMFME, GatiShakti, ODOP) into operational private corporate investments.',
    tags: ['Policy Mapping', 'Inter-Ministry Sync', 'Regulatory Compliance']
  },
  {
    name: 'FPO Stakeholder Moderation',
    category: 'Qualitative',
    level: 4,
    description: 'Facilitating focus groups with rural farming collectives and village heads to establish local micro-processing feasibility pipelines.',
    tags: ['Farmer Cooperative Sync', 'Grassroots Research', 'Ethical Research']
  },

  // Strategic Frameworks
  {
    name: 'Logistical Co-location Analysis',
    category: 'Strategic Frameworks',
    level: 5,
    description: 'Mapping farm production nodes, state-owned cold cold storages, and rapid retail clusters to define high-efficiency transit lanes.',
    tags: ['Hub-and-Spoke Logistics', 'Last-Mile Delivery', 'Cold-Chain Viability']
  },
  {
    name: 'Global Export Threat Mapping',
    category: 'Strategic Frameworks',
    level: 5,
    description: 'Decoding China\'s high-speed instant supply chains (Meituan, Alibaba) to engineer high-moat competitive frameworks for domestic markets.',
    tags: ['Export Tariffs', 'Export Controls', 'Sovereign Brand moats']
  },
  {
    name: 'Cold-Chain & Carrier Operations',
    category: 'Strategic Frameworks',
    level: 5,
    description: 'Direct expertise in heavy freight distribution, medical regulatory cold-chains, and customs duty brokerage systems (highly skilled in US courier access-node mapping).',
    tags: ['Cold-Chain Integrity', 'Customs Taxes & Tariffs', 'Access Points', 'Carrier Logistics']
  },

  // Core Tools
  {
    name: 'Python & Econometric R',
    category: 'Core Tools',
    level: 5,
    description: 'Advanced economic regression modeling using statsmodels, pandas, SciPy, and structural equation frameworks.',
    tags: ['Pandas', 'Statsmodels', 'Regression Tools', 'Data Science Stack']
  },
  {
    name: 'SQL (BigQuery / SnowFlake)',
    category: 'Core Tools',
    level: 5,
    description: 'Querying millions of trade database lines, import/export custom logs, and transport node telemetry streams.',
    tags: ['Complex Joins', 'Window Calculations', 'Trade Analysis']
  },
  {
    name: 'Tableau & Custom D3.js Charts',
    category: 'Core Tools',
    level: 4,
    description: 'Converting structural economic charts, SWOT tables, and spatial regression scatterplots into elegant dashboards for executives.',
    tags: ['Visual Density Layouts', 'D3 Transitions', 'Data Storytelling']
  }
];

// Interactive 3D Nodes representing Vatsalya's key Crop Intelligence Hubs across India
export const MARKET_NODES: MarketNode[] = [
  { id: 'node-na', name: 'Makhana Hub (Bihar)', cagr: 25.0, size: 360, color: '#10b981', x: -3.5, y: 1.5, z: 0.5 },
  { id: 'node-eu-green', name: 'Jeera Axis (Rajasthan/Gujarat)', cagr: 15.0, size: 450, color: '#3b82f6', x: 2.2, y: 3.2, z: -1.8 },
  { id: 'node-apac-retail', name: 'Amla Cluster (UP/MP)', cagr: 25.0, size: 280, color: '#ec4899', x: 4.8, y: -0.8, z: 1.8 },
  { id: 'node-na-health', name: 'Arhar Dal Zone (MP/Maharashtra)', cagr: 12.0, size: 310, color: '#f59e0b', x: -2.8, y: -2.2, z: 2.8 },
  { id: 'node-sa-fintech', name: 'Sesame Sector (Rajasthan/Gujarat)', cagr: 18.0, size: 195, color: '#8b5cf6', x: -1.8, y: -3.8, z: -0.8 },
  { id: 'node-mea-telecom', name: 'Mustard Orbit (Haryana/Rajasthan)', cagr: 22.0, size: 240, color: '#ef4444', x: 2.8, y: -2.8, z: -2.8 },
  { id: 'node-us-logistics', name: 'Global Logistics Hub (TP US-UPS Axis)', cagr: 99.2, size: 550, color: '#eab308', x: -4.5, y: 2.8, z: -2.5 }
];
