import { useState } from 'react';
import { ResearchProject } from '../types';
import * as Icons from 'lucide-react';

interface ProjectCardProps {
  project: ResearchProject;
  isSelected: boolean;
  onSelect: () => void;
  key?: string;
}

export default function ProjectCard({ project, isSelected, onSelect }: ProjectCardProps) {
  const [activeTab, setActiveTab] = useState<'insights' | 'methodology' | 'segments'>('insights');

  // Dynamically resolve lucide icons
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.FileText;
    return <IconComponent className="h-5 w-5 text-emerald-400" />;
  };

  return (
    <article
      id={`project-card-${project.id}`}
      className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden backdrop-blur-md cursor-pointer ${
        isSelected
          ? 'bg-slate-900/90 border-emerald-500/55 shadow-[0_0_20px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/20'
          : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-900/40 hover:border-slate-700/80'
      }`}
      onClick={onSelect}
    >
      {/* CARD ACCENT STRIP */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-300 ${
          isSelected ? 'bg-gradient-to-r from-emerald-500 to-blue-500' : 'bg-slate-800'
        }`}
      />

      <div className="p-6">
        {/* HEADER */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 group-hover:border-emerald-500/30 transition-colors duration-300 shadow-inner">
              {renderIcon(project.icon)}
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-emerald-400/90 font-mono bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-900/30">
                {project.sector}
              </span>
              <h3 className="font-sans font-semibold text-lg text-slate-100 tracking-tight mt-1.5 group-hover:text-emerald-300 transition-colors">
                {project.title}
              </h3>
            </div>
          </div>
          <div className="flex flex-col items-end shrink-0 font-mono">
            <span className="text-sm font-bold text-emerald-400">{project.cagr}</span>
            <span className="text-[9px] text-slate-400 uppercase tracking-widest">{project.timeframe}</span>
          </div>
        </div>

        {/* INTRODUCTION */}
        <p className="text-slate-300 text-xs leading-relaxed mb-5 font-sans">
          {project.summary}
        </p>

        {/* ANALYST STATS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-950/80 border border-slate-900/60 rounded-xl p-4 mb-5 font-mono">
          <div>
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-0.5 flex items-center gap-1">
              <Icons.LineChart className="w-3 h-3 text-emerald-500" /> Current Market
            </div>
            <div className="text-[11px] font-bold text-slate-200">{project.marketSizeCurrent}</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-0.5 flex items-center gap-1">
              <Icons.TrendingUp className="w-3 h-3 text-blue-400" /> Forecast Focus
            </div>
            <div className="text-[11px] font-bold text-slate-200">{project.marketSizeFuture}</div>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-0.5 flex items-center gap-1">
              <Icons.Globe className="w-3 h-3 text-purple-400" /> Geography
            </div>
            <div className="text-[10px] font-bold text-slate-300 truncate" title={project.geographicFocus}>
              {project.geographicFocus.split(' ')[0]} {project.geographicFocus.split(' ')[1] || ''}
            </div>
          </div>
        </div>

        {/* DETAILED DRILLDOWN ACCORDION - ONLY OPENS IF SELECTED OR FORCE ACCESSIBLE */}
        {isSelected && (
          <div className="border-t border-slate-800/80 pt-4 animate-fade-in">
            {/* COMPONENT NAVIGATION STATE SELECTOR */}
            <nav className="flex border-b border-slate-900/80 mb-4 font-mono text-[10px] uppercase tracking-wider">
              <button
                onClick={(e) => { e.stopPropagation(); setActiveTab('insights'); }}
                className={`pb-1.5 px-3 border-b-2 transition-all ${
                  activeTab === 'insights'
                    ? 'border-emerald-500 text-emerald-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Takeaways
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setActiveTab('methodology'); }}
                className={`pb-1.5 px-3 border-b-2 transition-all ${
                  activeTab === 'methodology'
                    ? 'border-blue-500 text-blue-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Methodology
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setActiveTab('segments'); }}
                className={`pb-1.5 px-3 border-b-2 transition-all ${
                  activeTab === 'segments'
                    ? 'border-purple-500 text-purple-400 font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Segment Shares
              </button>
            </nav>

            {/* TAB CONTENTS */}
            <div className="min-h-[140px]">
              {/* TAKEAWAYS/INSIGHTS */}
              {activeTab === 'insights' && (
                <div className="space-y-3">
                  <h4 className="text-[10px] text-emerald-400/90 font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <Icons.Lightbulb className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> Core Analysed Insights
                  </h4>
                  <ul className="space-y-2 text-slate-300 text-xs">
                    {project.keyInsights.map((insight, idx) => (
                      <li key={idx} className="flex gap-2 items-start leading-relaxed bg-slate-950/30 p-2.5 rounded-lg border border-slate-900">
                        <span className="text-[10px] font-mono font-bold text-slate-500 select-none mt-0.5">0{idx + 1}.</span>
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* METHODOLOGY */}
              {activeTab === 'methodology' && (
                <div className="space-y-3 font-sans">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="text-[10px] text-blue-400/90 font-mono uppercase tracking-wider flex items-center gap-1.5">
                      <Icons.Workflow className="w-3.5 h-3.5 text-blue-400" /> Research Framework
                    </h4>
                    {project.sampleSize && (
                      <span className="font-mono text-[9px] text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded-full border border-slate-900/60 flex items-center gap-1 scale-95 origin-right">
                        <Icons.Users className="w-2.5 h-2.5 text-blue-400" /> Sample: {project.sampleSize}
                      </span>
                    )}
                  </div>
                  
                  <div className="bg-slate-950/40 rounded-xl p-3 border border-slate-900 space-y-2.5 shadow-inner">
                    <p className="text-slate-300 text-xs italic leading-relaxed pb-2 border-b border-slate-900">
                      &ldquo;{project.background}&rdquo;
                    </p>
                    <ol className="space-y-2 text-slate-300 text-xs mt-2 pl-1">
                      {project.methodology.map((step, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start">
                          <span className="flex items-center justify-center w-5 h-5 rounded-md bg-blue-950/60 border border-blue-900 text-blue-400 text-[10px] font-mono leading-none shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed font-sans">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {/* SEGMENTS */}
              {activeTab === 'segments' && (
                <div className="space-y-3">
                  <h4 className="text-[10px] text-purple-400/90 font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <Icons.PieChart className="w-3.5 h-3.5 text-purple-400" /> Market Share Distribution
                  </h4>
                  <div className="space-y-3 bg-slate-950/30 p-3 rounded-xl border border-slate-900">
                    {project.segments.map((segment, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-sans">
                          <span className="text-slate-200 md:font-medium flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: segment.color }} />
                            {segment.name}
                          </span>
                          <span className="font-mono text-xs text-slate-400 font-semibold">
                            {segment.share}% <span className="text-[9px] text-purple-400 font-normal ml-1.5">{segment.growth}</span>
                          </span>
                        </div>
                        {/* Custom SVG Bar */}
                        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                              backgroundColor: segment.color,
                              width: `${segment.share}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* DOWNLOAD EXECUTIVE SHEET PLACEHOLDER */}
            <div className="mt-5 pt-3.5 border-t border-slate-900 flex flex-wrap gap-2 items-center justify-between text-slate-400 font-sans">
              <span className="text-[10px] font-mono flex items-center gap-1">
                <Icons.Lock className="w-3 h-3 text-slate-500" /> GATED ARTIFACT (NDA compliant models)
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  alert('Thank you for your interest! In a live deployment, this button downloads the sanitized Executive Report PDF containing core regressions.');
                }}
                className="flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono font-medium rounded-lg text-emerald-400 bg-emerald-950/50 border border-emerald-900/60 hover:bg-emerald-900/40 hover:text-emerald-300 transition-all shadow-sm"
              >
                <Icons.Download className="w-3 h-3" /> Sanitized PDF
              </button>
            </div>
          </div>
        )}

        {/* CLICK EXPANDER ARROW ON CLOSED CARDS */}
        {!isSelected && (
          <div className="mt-4 flex items-center justify-end">
            <span className="text-[9px] font-mono text-slate-500 group-hover:text-emerald-400 flex items-center gap-1.5 uppercase tracking-widest transition-colors duration-300">
              Drill Down Insight <Icons.ChevronRight className="w-3 h-3" />
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
