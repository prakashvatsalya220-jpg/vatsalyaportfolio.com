import { useState } from 'react';
import * as Icons from 'lucide-react';

export default function GithubDeployGuide() {
  const [username, setUsername] = useState('prakashvatsalya');
  const [repoName, setRepoName] = useState('mr-3d-portfolio');
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isCopied, setIsCopied] = useState<Record<string, boolean>>({});

  const triggerCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setIsCopied(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const steps = [
    {
      title: 'Repository Configuration',
      icon: 'GitFork',
      description: 'Prepare your local code workspace and set up your repository coordinates on your GitHub account.',
    },
    {
      title: 'Package & Vite Edits',
      icon: 'Settings2',
      description: 'Adapt your base paths and insert deployment shortcuts inside your project configuration files.',
    },
    {
      title: 'Action Deployment Workflow',
      icon: 'Cpu',
      description: 'Establish automated compile pipelines using GitHub Actions to update your live link on every single push.',
    }
  ];

  const packageJsonChange = `{
  "scripts": {
    "dev": "tsx server.ts",
    "build": "vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs",
    "start": "node dist/server.cjs",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}`;

  const viteConfigChange = `export default defineConfig(() => {
  return {
    base: '/${repoName || 'mr-3d-portfolio'}/', // Ensures assets align with sub-paths
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    // ...
  };
});`;

  const githubActionsWorkflow = `# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main, master ] # Trigger on pushes to parent branch

permissions:
  contents: write # Grants write rights to update gh-pages branch

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Compile Application
        run: npm run build

      - name: Deploy static files to GitHub Pages
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          folder: dist # Folder produced by build pipeline
          branch: gh-pages # Destination branch for Pages
`;

  return (
    <div id="github-hosting-concierge" className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden shadow-2xl">
      {/* GLOW DECORATIONS */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 blur-[80px] pointer-events-none" />

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between border-b border-slate-900 pb-4 mb-6 gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-950/60 border border-blue-900/40">
            <Icons.Github className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="text-sm font-sans font-semibold text-slate-100 flex items-center gap-1.5 leading-none">
              GitHub Pages Deployment Concierge
            </h3>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mt-1">
              Connect and launch your static portfolio in 3 steps
            </span>
          </div>
        </div>
        
        {/* INTERACTIVE INPUTS UNDERLAYED */}
        <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-xl text-left font-mono text-xs shrink-0 shadow-inner">
          <Icons.Link className="w-3.5 h-3.5 text-blue-400" />
          <div className="flex items-center gap-1 text-[11px]">
            <span className="text-slate-500 font-sans">github.com/</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-transparent text-blue-300 font-bold focus:outline-none w-28 border-b border-slate-800 focus:border-blue-500"
              placeholder="username"
            />
            <span className="text-slate-500">/</span>
            <input
              type="text"
              value={repoName}
              onChange={(e) => setRepoName(e.target.value)}
              className="bg-transparent text-emerald-300 font-bold focus:outline-none w-32 border-b border-slate-800 focus:border-emerald-500"
              placeholder="repository"
            />
          </div>
        </div>
      </header>

      {/* STEPS TIMELINE SELECTOR */}
      <nav className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        {steps.map((step, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveStep(idx)}
            className={`flex items-start gap-3.5 p-3 rounded-xl border text-left transition-all ${
              activeStep === idx
                ? 'bg-slate-900 border-blue-500/50 shadow-lg shadow-slate-950'
                : 'bg-slate-950/40 border-slate-900 hover:bg-slate-900/40 hover:border-slate-800'
            }`}
          >
            <div className={`w-6 h-6 rounded-md flex items-center justify-center font-mono text-xs font-bold leading-none shrink-0 ${
              activeStep === idx
                ? 'bg-blue-500 text-slate-950'
                : 'bg-slate-900 text-slate-400 border border-slate-800'
            }`}>
              {idx + 1}
            </div>
            <div>
              <h4 className={`text-xs font-sans font-semibold leading-none ${activeStep === idx ? 'text-blue-300' : 'text-slate-300'}`}>
                {step.title}
              </h4>
              <p className="text-[10px] text-slate-500 mt-1.5 leading-normal font-sans">
                {step.description}
              </p>
            </div>
          </button>
        ))}
      </nav>

      {/* ACTIVE STEP CONSOLE */}
      <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 shadow-inner">
        {activeStep === 0 && (
          <section className="space-y-4 font-sans animate-fade-in">
            <h4 className="text-xs text-blue-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Icons.Terminal className="w-4 h-4 text-blue-400" /> Init Git and Connect Remote
            </h4>
            <p className="text-slate-300 text-xs leading-relaxed">
              Open your local terminal in the project directory where you downloaded the ZIP file. Run these commands to initialize Git and bind it to your newly created GitHub repository.
            </p>

            <div className="space-y-3 font-mono text-xs">
              {/* CMD ONE */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 relative group">
                <button
                  type="button"
                  onClick={() => triggerCopy('cmd-init', `git init\ngit add .\ngit commit -m "feat: first commit of 3D analyst portfolio"`)}
                  className="absolute top-3 right-3 text-[10px] bg-slate-950 border border-slate-800 px-2 py-1 rounded text-slate-400 hover:text-slate-200 transition-all flex items-center gap-1 shadow"
                >
                  {isCopied['cmd-init'] ? <Icons.CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Icons.Copy className="w-3.5 h-3.5" />}
                  {isCopied['cmd-init'] ? 'Copied' : 'Copy'}
                </button>
                <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-2 select-none">Initialize and Commit Locally</div>
                <code className="text-slate-200 leading-relaxed block">
                  git init<br />
                  git add .<br />
                  git commit -m "feat: first commit of 3D analyst portfolio"
                </code>
              </div>

              {/* CMD TWO */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 relative group">
                <button
                  type="button"
                  onClick={() => triggerCopy('cmd-remote', `git remote add origin https://github.com/${username}/${repoName}.git\ngit branch -M main\ngit push -u origin main`)}
                  className="absolute top-3 right-3 text-[10px] bg-slate-950 border border-slate-800 px-2 py-1 rounded text-slate-400 hover:text-slate-200 transition-all flex items-center gap-1 shadow"
                >
                  {isCopied['cmd-remote'] ? <Icons.CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Icons.Copy className="w-3.5 h-3.5" />}
                  {isCopied['cmd-remote'] ? 'Copied' : 'Copy'}
                </button>
                <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-2 select-none">Link GitHub and Push</div>
                <code className="text-slate-300 leading-relaxed block text-[11px]">
                  git remote add origin <span className="text-blue-300">https://github.com/{username}/{repoName}.git</span><br />
                  git branch -M main<br />
                  git push -u origin main
                </code>
              </div>
            </div>
          </section>
        )}

        {activeStep === 1 && (
          <section className="space-y-4 font-sans animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs text-blue-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
                <Icons.FileJson className="w-4 h-4 text-blue-400" /> Host Asset Configurations
              </h4>
              <span className="text-[10px] font-mono text-slate-500">Add sub-path base routing</span>
            </div>
            
            <p className="text-slate-300 text-xs leading-relaxed">
              Because GitHub Pages serves your site on <code className="text-emerald-400 bg-emerald-950/30 border border-emerald-900/40 px-1.5 py-0.5 rounded text-[11px] font-mono">https://{username}.github.io/{repoName}/</code>, you must specify the base subdirectory path inside <code className="text-[11px] font-mono text-blue-300">vite.config.ts</code> so styling and script packages resolve without throwing 404 errors.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-3">
              {/* VITE EDIT CONSOLE */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 select-none">
                  <span>UPDATE VITE.CONFIG.TS</span>
                  <button
                    type="button"
                    onClick={() => triggerCopy('vite-edit', viteConfigChange)}
                    className="flex items-center gap-1 text-slate-400 hover:text-slate-200"
                  >
                    {isCopied['vite-edit'] ? 'Copied' : 'Copy Code'}
                  </button>
                </div>
                <pre className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 overflow-x-auto text-[10px] font-mono text-slate-300 max-h-56 leading-relaxed">
                  {viteConfigChange}
                </pre>
              </div>

              {/* PACKAGE DEPLOY CONSOLE */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 select-none">
                  <span>UPDATE PACKAGE.JSON SCRIPTS</span>
                  <button
                    type="button"
                    onClick={() => triggerCopy('pkg-edit', packageJsonChange)}
                    className="flex items-center gap-1 text-slate-400 hover:text-slate-200"
                  >
                    {isCopied['pkg-edit'] ? 'Copied' : 'Copy Scripts'}
                  </button>
                </div>
                <pre className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 overflow-x-auto text-[10px] font-mono text-slate-300 max-h-56 leading-relaxed">
                  {packageJsonChange}
                </pre>
              </div>
            </div>
          </section>
        )}

        {activeStep === 2 && (
          <section className="space-y-4 font-sans animate-fade-in">
            <h4 className="text-xs text-blue-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Icons.ShieldCheck className="w-4 h-4 text-blue-400" /> Automated Continuous Deployment (CI/CD)
            </h4>
            <p className="text-slate-300 text-xs leading-relaxed">
              Create a folder structured as <code className="text-[11px] font-mono text-blue-300">.github/workflows/</code> and file named <code className="text-[11px] font-mono text-blue-300">deploy.yml</code>. Paste this content inside. Now, every single time you push code updates to main, GitHub will compile and redeploy your 3D portfolio automatically!
            </p>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 select-none">
                <span>CREATE WORKFLOW AT: .github/workflows/deploy.yml</span>
                <button
                  type="button"
                  onClick={() => triggerCopy('workflow-edit', githubActionsWorkflow)}
                  className="flex items-center gap-1 text-slate-400 hover:text-slate-200"
                >
                  {isCopied['workflow-edit'] ? <Icons.CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Icons.Copy className="w-3.5 h-3.5" />}
                  {isCopied['workflow-edit'] ? 'Copied' : 'Copy Workflow'}
                </button>
              </div>
              <pre className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 overflow-x-auto text-[10px] font-mono text-slate-300 max-h-60 leading-relaxed shadow-inner">
                {githubActionsWorkflow}
              </pre>
            </div>
          </section>
        )}
      </div>

      {/* FOOTER LIVE LINK PREVIEW */}
      <footer className="mt-5 pt-4 border-t border-slate-900 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-[10px] font-mono text-slate-400 uppercase">
            PROJECTED LIVE PORTFOLIO ENDPOINT:
          </span>
        </div>
        <a
          href={`https://${username || 'username'}.github.io/${repoName || 'repository'}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono font-semibold text-emerald-400 hover:text-emerald-300 hover:underline flex items-center gap-1 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800"
        >
          https://{username || 'username'}.github.io/{repoName || 'repository'}/
          <Icons.ExternalLink className="w-3 h-3" />
        </a>
      </footer>
    </div>
  );
}
