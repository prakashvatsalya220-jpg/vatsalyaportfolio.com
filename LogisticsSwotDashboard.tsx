import { useState, useMemo } from 'react';
import {
  Cpu,
  Zap,
  Activity,
  TrendingUp,
  MapPin,
  Users,
  Globe,
  ChevronRight,
  Download,
  Github,
  Mail,
  Linkedin,
  FileText,
  BarChart3,
  LineChart,
  PieChart,
  Database,
  Network,
  BookOpen,
  Layers,
  Lightbulb,
  CheckCircle2,
  AlertOctagon,
  ArrowRight,
  ExternalLink,
  Plus
} from 'lucide-react';
import ThreeCanvas from './components/ThreeCanvas';
import ProjectCard from './components/ProjectCard';
import ReportGenerator from './components/ReportGenerator';
import LogisticsSwotDashboard from './components/LogisticsSwotDashboard';
import GithubDeployGuide from './components/GithubDeployGuide';
import { RESEARCH_PROJECTS, SKILLS_MATRIX, MARKET_NODES } from './data/portfolioData';

export default function App() {
  const [activeScene, setActiveScene] = useState<'globe' | 'terrain' | 'cubes'>('globe');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>('proj-darkstore-winwin');
  const [skillCategory, setSkillCategory] = useState<string>('All');

  // Find selected node details
  const selectedNode = useMemo(() => {
    if (!selectedNodeId) return null;
    return MARKET_NODES.find(n => n.id === selectedNodeId) || null;
  }, [selectedNodeId]);

  // Find related project for active selected node (to show recommendations)
  const relatedProject = useMemo(() => {
    if (!selectedNodeId) return null;
    if (selectedNodeId === 'node-na' || selectedNodeId === 'node-apac-retail') {
      return RESEARCH_PROJECTS.find(p => p.id === 'proj-darkstore-winwin');
    }
    if (selectedNodeId === 'node-eu-green' || selectedNodeId === 'node-na-health' || selectedNodeId === 'node-sa-fintech') {
      return RESEARCH_PROJECTS.find(p => p.id === 'proj-valueadd-multiplier');
    }
    if (selectedNodeId === 'node-mea-telecom') {
      return RESEARCH_PROJECTS.find(p => p.id === 'proj-policy-blueprint');
    }
    if (selectedNodeId === 'node-us-logistics') {
      return RESEARCH_PROJECTS.find(p => p.id === 'proj-teleperformance-logistics');
    }
    return null;
  }, [selectedNodeId]);

  // Filter skills based on chosen tabs
  const filteredSkills = useMemo(() => {
    if (skillCategory === 'All') return SKILLS_MATRIX;
    return SKILLS_MATRIX.filter(s => s.category === skillCategory);
  }, [skillCategory]);

  // Direct sync from project selection to 3D Node
  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    // Auto align corresponding 3D node
    if (projectId === 'proj-darkstore-winwin') setSelectedNodeId('node-na');
    else if (projectId === 'proj-valueadd-multiplier') setSelectedNodeId('node-eu-green');
    else if (projectId === 'proj-policy-blueprint') setSelectedNodeId('node-mea-telecom');
    else if (projectId === 'proj-teleperformance-logistics') setSelectedNodeId('node-us-logistics');
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    // Find related project and highlight it
    if (nodeId === 'node-na' || nodeId === 'node-apac-retail') {
      setSelectedProjectId('proj-darkstore-winwin');
    } else if (nodeId === 'node-eu-green' || nodeId === 'node-na-health' || nodeId === 'node-sa-fintech') {
      setSelectedProjectId('proj-valueadd-multiplier');
    } else if (nodeId === 'node-mea-telecom') {
      setSelectedProjectId('proj-policy-blueprint');
    } else if (nodeId === 'node-us-logistics') {
      setSelectedProjectId('proj-teleperformance-logistics');
    }
  };

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-emerald-500 selection:text-slate-950 flex flex-col antialiased">
      {/* GLOBAL BACKGROUND GLOW GRADIENTS */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[800px] right-10 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[450px] h-[450px] rounded-full bg-purple-500/5 blur-[130px] pointer-events-none" />

      {/* HEADER NAVIGATION */}
      <header id="portfolio-app-header" className="sticky top-0 z-40 bg-slate-950/70 border-b border-slate-900/80 backdrop-blur-md">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-blue-500 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center font-mono text-xs font-black text-emerald-400">
                VP
              </div>
            </div>
            <div>
              <span className="font-sans font-semibold tracking-tight text-slate-100 text-sm block">
                Vatsalya Prakash
              </span>
              <span className="text-[10px] text-slate-500 font-mono tracking-wider block leading-none mt-0.5 uppercase">
                MSc Agricultural Economics | Ex Market Researcher
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-mono tracking-wide text-slate-400 uppercase">
            <a href="#3d-workspace-section" className="hover:text-emerald-400 transition-colors">3D Workspace</a>
            <a href="#case-studies-section" className="hover:text-emerald-400 transition-colors">Case Studies</a>
            <a href="#skills-matrix-section" className="hover:text-emerald-400 transition-colors font-sans">Methodologies</a>
            <a href="#synthesizer-section" className="hover:text-emerald-400 transition-colors">Reports Sandbox</a>
            <a href="#hosting-section" className="hover:text-emerald-400 transition-colors">GitHub Host</a>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-emerald-950/30 border border-emerald-900/40 rounded-full font-mono text-[9px] text-emerald-400 font-semibold uppercase tracking-wider">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Consulting Active
            </span>
            <a
              href="mailto:prakashvatsalya56@gmail.com"
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-900 border border-slate-800 text-[11px] font-mono hover:bg-slate-800 rounded-lg text-slate-300 transition-all font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-500" /> Let's Connect
            </a>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT WRAPPER */}
      <main id="app-main-content" className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* HERO HEADER & INTRODUCTION */}
        <section id="hero-introduction-dashboard" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* PROFILE CARD */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-[50px] pointer-events-none" />
              
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full bg-slate-850 border-2 border-emerald-500/20 shadow-inner flex items-center justify-center text-emoji text-2xl select-none">
                  🌾
                </div>
                <div>
                  <h1 className="font-sans font-bold text-lg text-slate-100 tracking-tight leading-tight">
                    Vatsalya Prakash
                  </h1>
                  <p className="text-xs text-slate-400 font-sans mt-0.5 font-medium">
                    MSc Agricultural Economics
                  </p>
                  <p className="text-[10px] font-mono text-emerald-400 mt-0.5">
                    prakashvatsalya56@gmail.com
                  </p>
                </div>
              </div>

              <blockquote className="text-slate-300 text-xs leading-relaxed italic border-l-2 border-emerald-500/40 pl-3 py-1 mb-5">
                &ldquo;Connecting the dots between record agricultural outputs, catastrophic storage waste, and the revolutionary expansion of Q-Commerce dark stores in India.&rdquo;
              </blockquote>

              <div className="space-y-3 font-mono text-[10px] text-slate-400 pt-4 border-t border-slate-900">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-blue-400" /> Focus Crops</span>
                  <span className="text-slate-200">Makhana | Jeera | Spices | Pulses</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-emerald-400" /> Methodology Focus</span>
                  <span className="text-slate-200">Value-Chain & Margin Analysis</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Network className="w-3.5 h-3.5 text-purple-400" /> Policy Sync</span>
                  <span className="text-slate-200">PMFME Fast Track & GatiShakti</span>
                </div>
              </div>

              {/* SOCIAL BUTTON LINKS */}
              <div className="grid grid-cols-3 gap-2 mt-6">
                <a
                  href="https://github.com/prakashvatsalya220"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1 py-2.5 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 hover:text-slate-200 hover:border-slate-800 hover:bg-slate-900/60 transition-all text-center select-none"
                >
                  <Github className="w-4 h-4 text-emerald-400" />
                  <span className="text-[8px] font-mono uppercase tracking-wider">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/vatsalya-consulting?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1 py-2.5 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 hover:text-slate-200 hover:border-slate-800 hover:bg-slate-900/60 transition-all text-center select-none"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  <span className="text-[8px] font-mono uppercase tracking-wider">LinkedIn</span>
                </a>
                <button
                  type="button"
                  onClick={() => alert(`Direct references cited from NABCONS 2022, APEDA Trade registries, Care Analytics, and McKinsey Q-Commerce 2026 reports. All models validated against Vatsalya Prakash's 'India Agriculture & Dark Store Revolution' thesis.`)}
                  className="flex flex-col items-center gap-1 py-1.5 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 hover:text-slate-200 hover:border-slate-800 hover:bg-slate-900/60 transition-all text-center"
                >
                  <Download className="w-4 h-4 text-purple-400" />
                  <span className="text-[8px] font-mono uppercase tracking-wider">Blueprint</span>
                </button>
              </div>
            </div>

            {/* KEY HIGHLIGHTS STATS PILLS */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-4 font-mono text-center">
                <div className="text-slate-500 text-[9px] uppercase">Record Output</div>
                <div className="text-slate-200 text-sm font-bold mt-2">357.7 MMT</div>
                <div className="text-[8px] text-emerald-400 mt-1">Foodgrain 2024-25</div>
              </div>
              <div className="bg-slate-900/50 border border-slate-900 rounded-2xl p-4 font-mono text-center">
                <div className="text-slate-500 text-[9px] uppercase">Income Multipliers</div>
                <div className="text-slate-200 text-sm font-bold mt-2">3.0x - 4.0x</div>
                <div className="text-[8px] text-blue-400 mt-1">Direct Farmer Gains</div>
              </div>
            </div>
          </div>

          {/* 3D CANVAS & ACTIVE WORKSPACE ELEMENT */}
          <div className="lg:col-span-8 space-y-4" id="3d-workspace-section">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-950 border border-slate-900 p-4 rounded-2xl font-mono">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-500" />
                <span className="text-xs uppercase text-slate-300 font-semibold">Active 3D Projections</span>
              </div>
              
              {/* INTERACTIVE SCENE CONTROLS */}
              <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5 text-[10px] font-semibold uppercase tracking-wider">
                {[
                  { id: 'globe', label: 'Market Globe', icon: Globe },
                  { id: 'terrain', label: 'Economic Wave', icon: LineChart },
                  { id: 'cubes', label: 'CAGR Columns', icon: BarChart3 }
                ].map((scene) => {
                  const Icon = scene.icon;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      className={`flex items-center gap-1 px-3 py-1 rounded-md transition-all ${
                        activeScene === scene.id
                          ? 'bg-emerald-500 text-slate-950 font-bold'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                      onClick={() => setActiveScene(scene.id as any)}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {scene.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* THE WebGL 3D CANVAS */}
            <ThreeCanvas
              activeScene={activeScene}
              selectedNodeId={selectedNodeId}
              onNodeClick={handleNodeClick}
            />

            {/* GRAPH GEOGRAPHIC EXPLORATION SIDE DETAILS */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 font-sans relative">
              {selectedNode ? (
                <div className="animate-fade-in flex flex-wrap md:flex-nowrap items-start gap-4 justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/30 px-2 py-0.5 rounded-md">
                      ACTIVE 3D HOTSPOT SELECTION
                    </span>
                    <h3 className="font-sans font-bold text-md text-slate-100 mt-2 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedNode.color }} />
                      {selectedNode.name}
                    </h3>
                    <p className="text-xs text-slate-400 max-w-xl">
                      We model this crop sector node with detailed growth projections of <span className="font-mono text-emerald-400 font-semibold">{selectedNode.cagr}%</span>, capturing localized rural production clusters with a target scale of <span className="font-mono text-slate-200 font-semibold">₹{selectedNode.size} Crore</span>.
                    </p>
                  </div>

                  {/* RECOMMENDATION CASE STUDY BUTTON ACCORDING TO SELECTED NODE */}
                  {relatedProject && (
                    <div className="bg-slate-900 rounded-xl p-3 border border-slate-800/80 max-w-xs font-sans shrink-0 border-l-2 border-l-emerald-500">
                      <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block">Associated Case Study</span>
                      <h4 className="text-[11px] font-bold text-slate-200 truncate mt-1">{relatedProject.title}</h4>
                      <button
                        type="button"
                        onClick={() => handleProjectSelect(relatedProject.id)}
                        className="text-[9px] font-mono text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5 uppercase mt-2.5"
                      >
                        Navigate Study details <ArrowRight className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  )}
                  
                  {!relatedProject && (
                    <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 max-w-xs shrink-0 self-center font-mono text-[9px] text-slate-500">
                      🔒 SECURE CLIENT-MAPPED SECTOR (NDA restricted pipeline)
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-2 flex items-center justify-center gap-3 font-mono text-xs text-slate-400">
                  <Globe className="w-4 h-4 text-emerald-500 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>Interactive Map Idle • Spin and click standard colored globe hotspots to explore metrics.</span>
                </div>
              )}
            </div>

          </div>
        </section>

        {/* ACTIVE CASE STUDIES SECTION */}
        <section id="case-studies-section" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-950/60 border border-emerald-900/40 rounded-lg">
                <FileText className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-lg font-sans font-bold text-slate-100 tracking-tight leading-none">
                  Core Research Case Studies
                </h2>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mt-1.5">
                  Deep quantitative analyses & strategic risk indexing
                </span>
              </div>
            </div>
            
            <div className="font-mono text-[10px] text-slate-400">
              Showing {RESEARCH_PROJECTS.length} NDA-sanitized portfolios
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESEARCH_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isSelected={selectedProjectId === project.id}
                onSelect={() => handleProjectSelect(project.id)}
              />
            ))}
          </div>

          <div className="mt-8 transition-all duration-500">
            <LogisticsSwotDashboard />
          </div>
        </section>

        {/* INTERACTIVE REPORT SYNTHESIS PLAYGROUND */}
        <section id="synthesizer-section" className="scroll-mt-20">
          <ReportGenerator />
        </section>

        {/* SKILLS & ANALYTICAL METHODOLOGY SECTION */}
        <section id="skills-matrix-section" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-950/60 border border-blue-900/40 rounded-lg">
                <Layers className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-sans font-bold text-slate-100 tracking-tight leading-none">
                  Core Methodologies & Data Toolkit Matrix
                </h2>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mt-1.5">
                  Rigorous theoretical framework proficiency indices
                </span>
              </div>
            </div>

            {/* SKILLS TYPE STATE TOGGLER */}
            <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1 border border-slate-800 rounded-lg text-[10px] font-mono uppercase font-medium">
              {['All', 'Quantitative', 'Qualitative', 'Strategic Frameworks', 'Core Tools'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`px-3 py-1 rounded-md transition-all ${
                    skillCategory === cat
                      ? 'bg-blue-500 text-slate-950 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  onClick={() => setSkillCategory(cat)}
                >
                  {cat === 'Strategic Frameworks' ? 'Frameworks' : cat === 'Core Tools' ? 'Tools' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* GRID OF SKILLS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-900 p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between group hover:border-slate-800 hover:bg-slate-900/10 transition-all duration-300"
              >
                {/* BACKDROP GLOW GAUGE */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 blur-[40px] pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-blue-400 font-semibold">
                      {skill.category}
                    </span>
                    {/* STARS LEVEL PILLS */}
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, st) => (
                        <div
                          key={st}
                          className={`w-1.5 h-1.5 rounded-full ${
                            st < skill.level ? 'bg-emerald-400' : 'bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <h4 className="font-sans font-bold text-slate-100 text-sm tracking-tight group-hover:text-blue-300 transition-colors">
                    {skill.name}
                  </h4>
                  
                  <p className="text-slate-300 text-xs mt-2.5 leading-relaxed font-sans">
                    {skill.description}
                  </p>
                </div>

                {/* SKILLS DECORATIVE METRIC TAGS */}
                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-950">
                  {skill.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[8px] font-mono text-slate-500 bg-slate-900/50 px-2 py-0.5 rounded border border-slate-900">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GITHUB DEPLOY CONCIERGE PANEL */}
        <section id="hosting-section" className="scroll-mt-20">
          <GithubDeployGuide />
        </section>

      </main>

      {/* FOOTER */}
      <footer id="portfolio-app-footer" className="mt-20 border-t border-slate-900/80 bg-slate-950/70 p-8 backdrop-blur-md text-center text-slate-500 font-mono text-xs">
        <div className="w-full max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 select-none">
            <div className="w-6 h-6 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center font-bold text-[10px] text-emerald-400">
              VP
            </div>
            <span>Vatsalya Prakash • Portfolio © 2026</span>
          </div>

          <div className="flex items-center gap-6 text-[10px] uppercase font-semibold">
            <a href="#3d-workspace-section" className="hover:text-slate-300 transition-colors">Workspace</a>
            <span>•</span>
            <a href="#case-studies-section" className="hover:text-slate-300 transition-colors">Studies</a>
            <span>•</span>
            <a href="mailto:prakashvatsalya56@gmail.com" className="hover:text-slate-300 transition-colors text-emerald-400">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
