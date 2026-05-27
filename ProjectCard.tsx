export interface SegmentData {
  name: string;
  share: number;
  growth: string;
  color: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  sector: string;
  summary: string;
  background: string;
  methodology: string[];
  sampleSize?: string;
  marketSizeCurrent: string;
  marketSizeFuture: string;
  cagr: string;
  timeframe: string;
  keyInsights: string[];
  geographicFocus: string;
  segments: SegmentData[];
  icon: string;
}

export interface SkillItem {
  name: string;
  category: 'Quantitative' | 'Qualitative' | 'Strategic Frameworks' | 'Core Tools';
  level: number; // 1-5 scale
  description: string;
  tags: string[];
}

export interface MarketNode {
  id: string;
  name: string;
  cagr: number;
  size: number; // in $B
  color: string;
  x: number;
  y: number;
  z: number;
}
