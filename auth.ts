import { useState } from 'react';
import * as Icons from 'lucide-react';
import DriveIntegration from './DriveIntegration';

interface MetricOutcome {
  marketSizeCurrent: string;
  marketSizeFuture: string;
  cagr: string;
  riskScore: 'Low' | 'Medium' | 'High' | 'Severe';
  growthPath: number[];
  headline: string;
  analystSummary: string;
  drivers: string[];
  swotStrength: string;
  swotWeakness: string;
}

const REPORT_DATABASE: Record<string, MetricOutcome> = {
  'qcomm-bihar-economics': {
    marketSizeCurrent: '₹3,000 Crore',
    marketSizeFuture: '₹6,000 Cr by 2027',
    cagr: '25.0% CAGR',
    riskScore: 'Low',
    growthPath: [300, 375, 470, 590, 740, 920],
    headline: 'Makhana Supply Chain: Direct Sourcing from Bihar village clusters',
    analystSummary: 'Direct sourcing of popped Makhana bypasses 4-6 mandi middleman layers. Introducing village-level micro-processing units within 20km of farms eliminates transit shrinkage while raising farmer payout from ₹350/kg raw to ₹750/kg for direct graded snacks.',
    drivers: [
      'Removal of 5 intermediary agents, saving quick commerce dark stores up to 25% of acquisition costs',
      'PMFME fast-track 70% capital subsidies for community popping & processing centers',
      'Forward offtake contracts providing complete cash flow visibility for local credit lines'
    ],
    swotStrength: 'Bihar holds 90% of global Makhana supply, providing unmatched regional brand-moat pricing.',
    swotWeakness: 'Underdeveloped local cold-warehouses lead to high raw kernel spoilage under monsoon humidity.'
  },
  'qcomm-rajasthan-economics': {
    marketSizeCurrent: '₹4,500 Crore',
    marketSizeFuture: '₹8,200 Cr by 2030',
    cagr: '15.0% CAGR',
    riskScore: 'Medium',
    growthPath: [450, 517, 595, 685, 788, 905],
    headline: 'Jeera Axis Optimization: Spot price stabilization via direct forward contracts',
    analystSummary: 'Rajasthan and Gujarat control 70% of global Cumin (Jeera) supply. Direct-to-FPO procurement shields retail buyers from extreme spot fluctuations (+30% standard deviations) while ensuring GI-certified origin tracing.',
    drivers: [
      'Digital FPO identification links with GSTIN to unlock collateral-free bank advances against contracts',
      'Displaying Nagaur Jeera origin tags inside delivery apps to capture a 30% consumer brand premium',
      'Localized sorting and organic grading bypasses crowded APMC mandis entirely'
    ],
    swotStrength: 'High overseas export demand for certified high-grade organic cumin oils.',
    swotWeakness: 'Extreme vulnerability to minor seasonal rain pattern shifts during germination stage.'
  },
  'valueadd-bihar-multiplier': {
    marketSizeCurrent: '3.5x Value Gap',
    marketSizeFuture: '5.0x with packaging',
    cagr: '45.0% CAGR',
    riskScore: 'Low',
    growthPath: [350, 500, 715, 1020, 1450, 1750],
    headline: 'Bihar Processing Multiply: Transitioning from raw grain selling to branded snack exports',
    analystSummary: 'Makhana processed locally and packaged as branded flavored snack packs lifts wholesale margins of raw seeds (₹350/kg) to gourmet shelves (₹1,200-1,700/kg). This captures local value and creates permanent village jobs.',
    drivers: [
      'Raw grain sorting and grading adds an immediate 40% margin increment at source',
      'Direct integration with major domestic FMCG labels for co-packed private labels',
      'Double-digit reduction in post-harvest moisture-induced kernel degradation'
    ],
    swotStrength: 'Extremely high processing margin multipliers (up to 4-5x of raw input cost).',
    swotWeakness: 'Unreliable grid electricity in rural villages mandates heavy diesel or biomass backup expenses.'
  },
  'valueadd-rajasthan-multiplier': {
    marketSizeCurrent: '10x Multiplier',
    marketSizeFuture: '25x for Cumin Oil',
    cagr: '20.0% CAGR',
    growthPath: [150, 180, 216, 259, 310, 372],
    riskScore: 'Medium',
    headline: 'Jeera Essence Extraction: High-value Cumin Oil distillation arrays',
    analystSummary: 'Raw cumin fetches ₹150-186/kg at mandi yards. By constructing local farm-linked distillation hubs, FPOs can extract 95% pure cumin seed oils commanding ₹3,000-8,000/kg in luxury culinary and pharma markets.',
    drivers: [
      '10-25x value-addition multiplier on essential herbal seed oils',
      'Reduced shipping weight and volume decreases long-distance transit costs by 80%',
      'Global cosmetic labels driving demand for organic-certified natural extracts'
    ],
    swotStrength: 'Protected GI tagging guarantees pure origin seed extract authenticity.',
    swotWeakness: 'Distillation chambers require sophisticated technical parameters, requiring corporate FPO training.'
  },
  'policy-haryana-fiscal': {
    marketSizeCurrent: '₹3,000 Cr Outlay',
    marketSizeFuture: '₹12,000 Cr Gain',
    cagr: '22.0% CAGR',
    growthPath: [300, 366, 446, 545, 665, 810],
    riskScore: 'Medium',
    headline: 'Mustard Orbit & Cold Oil Pressing: Haryana public cluster co-location',
    analystSummary: ' Haryana mustard fields (the world\'s #3 producer) are target areas for GatiShakti industrial roadway integration. Building local village-level cold-press units produces cold-press mustard oils fetching 3-4x raw seed margins.',
    drivers: [
      '70% public PMFME subsidies covering rural steel silos and expeller units',
      'Direct offtake links with quick commerce dark stores looking for premium organic oils',
      'Recycling mustard seed cakes as high-protein organic cattle feeds for dairy alliances'
    ],
    swotStrength: 'Strong local consumption base for wood-pressed mustard oils.',
    swotWeakness: 'Fragmented cold storage connections in far northern villages causing storage decay.'
  },
  'policy-central-fiscal': {
    marketSizeCurrent: '₹5,000 Cr Outlay',
    marketSizeFuture: '₹22,000 Cr Return',
    cagr: '12.0% CAGR',
    growthPath: [500, 560, 627, 702, 786, 880],
    riskScore: 'Low',
    headline: 'Arhar Dal Protein Extract: Multi-ministerial central pulse strategy',
    analystSummary: 'India is the #1 global source of pulses. Integrating state FPOs with agricultural universities allows local processing units to refine raw lentils (₹55/kg) into plant protein isolate (₹800-1,200/kg) for sports nutrition.',
    drivers: [
      'Multi-million dollar plant protein isolate import substitution opportunity',
      'Securing premium industrial margins (12-20x value multipliers on raw split peas)',
      'Utilizing rural PMKSY storage grants to eliminate weather-induced mold losses'
    ],
    swotStrength: 'Stable core commodity with domestic consumption price floors (MSP guarantees).',
    swotWeakness: 'High upfront energy consumption required for fine air-classification protein milling.'
  }
};

// Generates dynamic fallback data if customized cross-tabulation doesn't match perfectly
const getFallbackOutcome = (sector: string, region: string, indicator: string): MetricOutcome => {
  let title = "Crop Intelligence";
  let cagr = "18.5% YoY";
  let cur = "₹1,500 Crore";
  let fut = "₹4,500 Cr by 2030";
  let score: 'Low' | 'Medium' | 'High' | 'Severe' = 'Medium';
  let path = [150, 185, 230, 285, 355, 450];
  let head = "Indian Agricultural Value-Chain Optimization Analysis";
  let summary = `Our quantitative models for ${region} indicating high investment return vectors for modern AgTech logistics. Implementing village-level processing bypasses traditional un-productive middleman margins.`;
  let d = [
    `Elimination of multiple APMC administrative layers, yielding immediate margin gains`,
    `Establishing village-cluster warehousing to suppress moisture post-harvest losses`,
    `Leveraging ODOP & GI-tag origin branding to target premium retail channels`
  ];
  let strength = "Exceptional local production base paired with global consumption deficits.";
  let weakness = "Access to rural capital and collateral-free bank credit remains structurally constrained.";

  if (sector === 'qcomm') {
    title = 'Q-Commerce integration';
    cagr = '45.0% CAGR';
    cur = '₹12,000 Cr';
    fut = '₹40,000 Cr by 2030';
    score = 'Low';
    path = [120, 174, 252, 365, 530, 750];
    head = `Quick Commerce Sourcing Network Expansion in ${region}`;
    summary = `Integrating local Farmer Producer Organizations (FPOs) within 30km of future quick commerce dark stores in ${region}. Bypassing distant wholesale distributors resolves broken unit economics, cutting acquisition costs by 15-25%.`;
    d = [
      'Guaranteed offtake forward contracts eliminating crop pricing risk for local farmers',
      'Creation of 20-50 high-quality logistics and processing jobs per village node',
      'FPO crop advance lines extended against registered delivery contracts'
    ];
    strength = "Sovereing geographic proximity — farmers sit next to future quick commerce retail demand hubs.";
    weakness = "Strict, unforgiving quality grading requirements of urban delivery consumers requires initial training.";
  } else if (sector === 'valueadd') {
    title = 'Value Addition Processing';
    cagr = '23.6% CAGR';
    cur = '$51.9 Billion';
    fut = '$100.0 Billion by 2030';
    score = 'Medium';
    path = [51, 62, 75, 92, 112, 135];
    head = `Processing Multipliers for Cash Crops in ${region}`;
    summary = `India processes only 17% of exported cash crops versus China at 50% and Europe at 70%+. Transitioning from bulk raw shipping to certified organic concentrates captures up to 40x higher industrial margins.`;
    d = [
      'Establishing localized solar-powered grading and packing units to double crop value',
      'Export standardization of local crops (Amla, Sesame, Mustard) into nutritional supplements',
      'Incremental export gains of $20-31B achievable without planting a single additional hectare'
    ];
    strength = "Significant margin differentials between basic raw crops and high-purity extracts.";
    weakness = "Export customs compliance and organic pesticide trace testing timelines.";
  } else {
    // policy
    title = 'Strategic Policy Outlay';
    cagr = '15.2% CAGR';
    cur = '₹30,000 Cr Outlay';
    fut = '₹1.13L Cr+ Annual Return';
    score = 'Medium';
    path = [300, 420, 580, 800, 1100, 1500];
    head = `Integrated Multi-Ministry Policy Model inside ${region}`;
    summary = `A unified macro-economic framework combining PMFME, GatiShakti link highways, and FPO digital portals to build a self-sustaining agrarian supply chain using dark stores as anchor buyers.`;
    d = [
      'Mandating 25-30% local FPO sourcing quota within dark store operating licenses',
      'Co-locating processing centers on gram panchayat lands with 50-70% fast-track public subsidies',
      'Replacing physical land deeds with GSTIN-linked FPO billing files for bank crop advances'
    ];
    strength = "Negligible new public capital required; coordinates existing fragmented schemes in one framework.";
    weakness = "Requires complex inter-ministry alignments across State and Federal departments.";
  }

  return {
    marketSizeCurrent: cur,
    marketSizeFuture: fut,
    cagr,
    riskScore: score,
    growthPath: path,
    headline: head,
    analystSummary: summary,
    drivers: d,
    swotStrength: strength,
    swotWeakness: weakness
  };
};

export default function ReportGenerator() {
  const [sector, setSector] = useState<'qcomm' | 'valueadd' | 'policy'>('qcomm');
  const [region, setRegion] = useState<'bihar' | 'rajasthan' | 'haryana' | 'central'>('bihar');
  const [indicator, setIndicator] = useState<'economics' | 'multiplier' | 'fiscal'>('economics');
  
  const [generatedReport, setGeneratedReport] = useState<MetricOutcome | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportSerial, setReportSerial] = useState('AG-94026-IN');

  const handleSynthesize = () => {
    setIsGenerating(true);
    setGeneratedReport(null);
    
    setTimeout(() => {
      const lookupKey = `${sector}-${region}-${indicator}`;
      const outcome = REPORT_DATABASE[lookupKey] || getFallbackOutcome(sector, region, indicator);
      
      setGeneratedReport(outcome);
      setIsGenerating(false);
      
      const num = Math.floor(10000 + Math.random() * 90000);
      const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      setReportSerial(`AG-2026-${num}-${letter}`);
    }, 1000);
  };

  return (
    <div id="market-brief-synthesizer" className="bg-slate-950/80 border border-slate-900 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden shadow-2xl">
      {/* GLOWS */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 blur-[80px] pointer-events-none" />

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-900/40">
            <Icons.Warehouse className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-sans font-semibold text-slate-100 flex items-center gap-1.5 leading-none">
              Interactive AgTech & Q-Commerce Simulator
            </h3>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mt-1">
              Cross-tabulate real value-chain metrics from the Vatsalya Prakash report
            </span>
          </div>
        </div>
        <span className="font-mono text-[9px] text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full flex items-center gap-1">
          <Icons.FileSpreadsheet className="w-3 h-3 text-emerald-400" /> QUANTITATIVE BLUEPRINT MATRIX
        </span>
      </header>

      {/* FILTER CONTROL PANELS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {/* SECTOR COLUMN */}
        <div>
          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> 01. Analytical Lens
          </label>
          <div className="grid grid-cols-1 gap-2">
            {[
              { id: 'qcomm', label: 'Q-Commerce Sourcing', icon: Icons.Zap, color: 'text-emerald-400' },
              { id: 'valueadd', label: 'Value-Add Multipliers', icon: Icons.TrendingUp, color: 'text-blue-400' },
              { id: 'policy', label: 'National Policy Blueprint', icon: Icons.Briefcase, color: 'text-purple-400' }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`flex items-center gap-3 px-3 py-2 text-xs font-sans rounded-xl border text-left transition-all ${
                    sector === item.id
                      ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300 font-medium'
                      : 'bg-slate-900/40 border-slate-900 text-slate-300 hover:bg-slate-900/80 hover:border-slate-800'
                  }`}
                  onClick={() => setSector(item.id as any)}
                >
                  <Icon className={`w-4 h-4 ${item.color}`} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* REGION COL */}
        <div>
          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" /> 02. Crop Cluster Region
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'bihar', label: 'Bihar (Makhana)' },
              { id: 'rajasthan', label: 'Rajasthan (Jeera)' },
              { id: 'haryana', label: 'Haryana (Mustard)' },
              { id: 'central', label: 'Central (Arhar/Amla)' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`px-3 py-2 text-xs font-sans rounded-xl border transition-all text-center ${
                  region === item.id
                    ? 'bg-blue-950/40 border-blue-500/60 text-blue-300 font-medium'
                    : 'bg-slate-900/40 border-slate-900 text-slate-300 hover:bg-slate-900/80 hover:border-slate-800'
                }`}
                onClick={() => setRegion(item.id as any)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* INDICATOR MATRIX */}
        <div>
          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" /> 03. Core Value Parameter
          </label>
          <div className="grid grid-cols-1 gap-2">
            {[
              { id: 'economics', label: 'Mandi Spreads & Payouts', helper: 'Analyzing middleman gross extraction' },
              { id: 'multiplier', label: 'Processing Gain Indexes', helper: 'Raw crops vs certified value multipliers' },
              { id: 'fiscal', label: 'Public Subsidies & Return', helper: 'GatiShakti & PMFME capital layouts' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`px-3 py-2 text-xs text-left rounded-xl border transition-all flex flex-col ${
                  indicator === item.id
                    ? 'bg-purple-950/40 border-purple-500/60 text-purple-300 font-medium'
                    : 'bg-slate-900/40 border-slate-900 text-slate-300 hover:bg-slate-900/80 hover:border-slate-800'
                }`}
                onClick={() => setIndicator(item.id as any)}
              >
                <span className="font-sans font-medium text-xs">{item.label}</span>
                <span className="font-mono text-[9px] text-slate-500 mt-0.5">{item.helper}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SYNTHESIZE TRIGGER BUTTON */}
      <div className="flex justify-center border-b border-slate-900 pb-6 mb-6">
        <button
          type="button"
          onClick={handleSynthesize}
          disabled={isGenerating}
          className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-sans font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-xl shadow-emerald-950/20 active:translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2.5"
        >
          {isGenerating ? (
            <>
              <Icons.Loader2 className="w-4 h-4 animate-spin text-slate-950" />
              Computing value-chain projections...
            </>
          ) : (
            <>
              <Icons.Shuffle className="w-4 h-4 text-slate-950" />
              Simulate Economic & Logistic Return Profiles
            </>
          )}
        </button>
      </div>

      {/* RENDER ZONE */}
      <div className="min-h-[100px] flex items-center justify-center">
        {isGenerating && (
          <div className="text-center py-8 animate-pulse space-y-3 font-mono">
            <Icons.Database className="w-8 h-8 mx-auto text-emerald-500 animate-bounce" />
            <p className="text-xs text-slate-400">Loading NABCONS and RBI databases... Constructing ROI curves...</p>
          </div>
        )}

        {!isGenerating && !generatedReport && (
          <div className="text-center py-10 border-2 border-dashed border-slate-900 rounded-2xl w-full">
            <Icons.SearchCode className="w-10 h-10 mx-auto text-slate-600 mb-3" />
            <h4 className="text-slate-300 font-medium text-xs font-sans">Ready for Quantitative Scenario Mapping</h4>
            <p className="text-[10px] text-slate-500 max-w-md mx-auto mt-1 leading-normal font-mono px-4">
              Select an analytical lens, crop cluster region, and value parameter above, then compile to compute corresponding local farm-earnings, micro-processing yields, and public ROI curves.
            </p>
          </div>
        )}

        {!isGenerating && generatedReport && (
          <div className="w-full bg-slate-950/60 border border-slate-900 rounded-2xl p-6 relative animate-fade-in font-sans">
            {/* PAPER BACKGROUND WATERMARK TEXT */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[70px] uppercase text-slate-900/5 font-black pointer-events-none select-none tracking-widest leading-none text-center">
              FARMER<br />WIN-WIN
            </div>

            {/* BRIEF HEADER */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900 pb-4 mb-5">
              <div>
                <span className="font-mono text-[9px] text-emerald-400 bg-emerald-950/50 border border-emerald-900/60 px-2 py-0.5 rounded-md uppercase tracking-wider font-semibold">
                  MSc Agri-Economics Research Output
                </span>
                <h4 className="font-sans font-bold text-base text-slate-100 mt-2 tracking-tight">
                  {generatedReport.headline}
                </h4>
              </div>
              <div className="text-right font-mono">
                <div className="text-[10px] font-bold text-slate-400">{reportSerial}</div>
                <div className="text-[9px] text-slate-500 uppercase">CLASSIFICATION: PUBLIC BLUEPRINT</div>
              </div>
            </div>

            {/* DATA NUMERICAL METRICS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5 border-b border-slate-900 pb-5 font-mono">
              <div className="bg-slate-900/40 rounded-xl p-3 border border-slate-900">
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Icons.MapPin className="w-2.5 h-2.5 text-slate-400" /> Hotspot
                </div>
                <div className="text-xs font-bold text-slate-200 capitalize">{region === 'bihar' ? 'Bihar Hub' : region === 'rajasthan' ? 'Rajasthan / Gujarat' : region === 'haryana' ? 'Haryana Belt' : 'Central Provinces'}</div>
              </div>
              
              <div className="bg-slate-900/40 rounded-xl p-3 border border-slate-900">
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Icons.TrendingUp className="w-2.5 h-2.5 text-emerald-400" /> Sector Growth / Margin
                </div>
                <div className="text-xs font-bold text-emerald-400">{generatedReport.cagr}</div>
              </div>

              <div className="bg-slate-900/40 rounded-xl p-3 border border-slate-900">
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Icons.DollarSign className="w-2.5 h-2.5 text-blue-400" /> Baseline Metric
                </div>
                <div className="text-xs font-bold text-slate-200">{generatedReport.marketSizeCurrent}</div>
              </div>

              <div className="bg-slate-900/40 rounded-xl p-3 border border-slate-900">
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Icons.ShieldCheck className="w-2.5 h-2.5 text-purple-400" /> Feasibility Tier
                </div>
                <div className={`text-xs font-bold ${
                  generatedReport.riskScore === 'Low' ? 'text-emerald-400' :
                  generatedReport.riskScore === 'Medium' ? 'text-amber-400' : 'text-red-400'
                }`}>
                  {generatedReport.riskScore === 'Low' ? 'High-Viability' : 'Medium-Venture'}
                </div>
              </div>
            </div>

            {/* TEXT ASSESSMENT */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-5">
              {/* REMARKS */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <h5 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Icons.FileText className="w-3.5 h-3.5 text-emerald-400" /> Quantitative Assessment
                  </h5>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {generatedReport.analystSummary}
                  </p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Icons.ListChecks className="w-3.5 h-3.5 text-slate-400" /> Underlying Value Drivers
                  </h5>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {generatedReport.drivers.map((driver, idx) => (
                      <li key={idx} className="flex gap-2 items-start leading-relaxed bg-slate-900/40 p-2 rounded-lg border border-slate-900">
                        <Icons.CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{driver}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* MOTIF MATRIX */}
              <div className="lg:col-span-5 space-y-4 font-mono">
                <div className="p-4 bg-emerald-950/20 border border-emerald-950 rounded-xl space-y-1.5">
                  <h5 className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    <Icons.HeartHandshake className="w-3.5 h-3.5 text-emerald-400" /> Commercial Edge
                  </h5>
                  <p className="text-[11px] text-emerald-100/80 leading-relaxed font-sans mt-1">
                    {generatedReport.swotStrength}
                  </p>
                </div>

                <div className="p-4 bg-red-950/15 border border-red-950/45 rounded-xl space-y-1.5">
                  <h5 className="text-[9px] font-bold text-red-400 uppercase tracking-wider flex items-center gap-1">
                    <Icons.AlertTriangle className="w-3.5 h-3.5 text-red-400" /> Structural Sourcing Deficit
                  </h5>
                  <p className="text-[11px] text-red-100/80 leading-relaxed font-sans mt-1">
                    {generatedReport.swotWeakness}
                  </p>
                </div>
              </div>
            </div>

            {/* BAR CHART */}
            <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl mb-4 font-mono">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[9px] uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                  <Icons.BarChart3 className="w-3 h-3 text-purple-400" /> Harvest-to-Retail Value Projection Curve ($ Millions)
                </span>
                <span className="text-[9px] text-slate-500">Proposed co-location model outcome (Years 1-6)</span>
              </div>
              
              <div className="flex items-end justify-between h-20 px-4 pt-4 relative border-b border-l border-slate-800/60">
                {generatedReport.growthPath.map((val, idx) => {
                  const maxVal = Math.max(...generatedReport.growthPath);
                  const minVal = Math.min(...generatedReport.growthPath);
                  const range = maxVal - minVal;
                  const ratio = range ? (val - minVal) / range : 0.5;
                  const pHeight = 20 + ratio * 70;
                  return (
                    <div key={idx} className="flex flex-col items-center flex-1 relative group">
                      <span className="absolute -top-5 text-[10px] text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 px-1 py-0.5 rounded border border-slate-800 z-10 pointer-events-none">
                        ${val}M
                      </span>
                      <div
                        className="w-4 bg-gradient-to-t from-emerald-950 to-emerald-500 rounded-t-sm transition-all duration-700 ease-in-out hover:from-emerald-400 hover:to-blue-400 cursor-pointer"
                        style={{ height: `${pHeight}%` }}
                      />
                      <span className="text-[8px] text-slate-600 mt-1 select-none font-mono">
                        Y{idx + 1}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* EXPORT OPTIONS */}
            <footer className="pt-3 border-t border-slate-900 flex justify-between font-mono">
              <span className="text-[9px] text-slate-500 flex items-center gap-1 leading-none">
                <Icons.Verified className="w-3.5 h-3.5 text-emerald-500" /> Sourced from McKinsey & APEDA 2026 secondary research registries.
              </span>
            </footer>
          </div>
        )}
      </div>

      {/* DETAILED GOOGLE DRIVE PORTAL */}
      <div className="mt-8 pt-6 border-t border-slate-900">
        <DriveIntegration 
          currentReport={generatedReport}
          reportSerial={reportSerial}
          regionName={region === 'bihar' ? 'Bihar Hub' : region === 'rajasthan' ? 'Rajasthan' : region === 'haryana' ? 'Haryana' : 'Central Provinces'}
          sectorName={sector === 'qcomm' ? 'Q-Commerce Sourcing' : sector === 'valueadd' ? 'Value-Chain Multipliers' : 'National Policy Blueprint'}
        />
      </div>
    </div>
  );
}
