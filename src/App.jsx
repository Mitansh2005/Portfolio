import React from 'react';
import mitanshPic from './assets/mitansh.png';
import imgCulinaryConnect from './assets/culinaryconnect.png';
import imgAiInterview from './assets/AI-interview-platform.png';

function App() {
  return (
    <>
      {/* TopAppBar Shell */}
      <header className="fixed top-0 w-full z-50 bg-neutral-950/40 backdrop-blur-xl border-b border-white/5 shadow-[0_0_40px_rgba(109,221,255,0.05)]">
        <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-cyan-400" data-icon="terminal">terminal</span>
            <span className="font-mono text-lg font-bold tracking-widest text-cyan-400">M. PITHADIA</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 font-sans text-neutral-100 font-medium tracking-tight">
            <a className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors duration-300" href="#profile">Profile</a>
            <a className="text-neutral-400 hover:text-cyan-300 transition-colors duration-300" href="#skills">Capabilities</a>
            <a className="text-neutral-400 hover:text-cyan-300 transition-colors duration-300" href="#experience">Experience</a>
            <a className="text-neutral-400 hover:text-cyan-300 transition-colors duration-300" href="#projects">Projects</a>
          </nav>
          <div className="md:hidden">
            <span className="material-symbols-outlined text-neutral-100" data-icon="menu">menu</span>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-4 max-w-2xl mx-auto space-y-4">
        {/* Hero Profile Section */}
        <section id="profile" className="bg-surface-container-low p-6 rounded-xl light-leak flex flex-col items-center text-center gap-4">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-2 border-primary/20 p-1">
              <img 
                alt="Mitansh Pithadia" 
                className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                src={mitanshPic} 
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-primary text-on-primary w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-sm" data-icon="bolt" style={{fontVariationSettings: "'FILL' 1"}}>bolt</span>
            </div>
          </div>
          <div className="w-full max-w-lg bg-neutral-950 rounded-lg overflow-hidden border border-white/10 shadow-2xl mt-2 text-left font-label text-sm">
            {/* Terminal Header */}
            <div className="bg-neutral-900/80 px-4 py-2 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="ml-auto mr-auto text-neutral-500 text-xs font-mono">mitansh@agentic-core:~</span>
            </div>
            {/* Terminal Body */}
            <div className="p-5 text-neutral-300 space-y-3">
              <div>
                <span className="text-primary">mitansh@agentic-core</span>
                <span className="text-on-surface-variant">:</span>
                <span className="text-secondary">~</span>
                <span className="text-on-surface-variant">$ </span>
                <span className="text-neutral-100">whoami</span>
              </div>
              <div className="pl-2 border-l-2 border-primary/30 text-cyan-400">
                &gt; Mitansh Pithadia | <span className="text-neutral-300">Associate AI Engineer</span>
              </div>
              <div className="pl-2 border-l-2 border-primary/30 text-neutral-400 leading-relaxed">
                &gt; Architecting agentic ecosystems and high-scale AI infrastructure.<br/>
                &gt; Bridging the gap between machine logic and human utility.
              </div>
              <div className="pt-2 flex items-center">
                <span className="text-primary">mitansh@agentic-core</span>
                <span className="text-on-surface-variant">:</span>
                <span className="text-secondary">~</span>
                <span className="text-on-surface-variant">$ </span>
                <span className="w-2.5 h-4 bg-cyan-400 ml-2 animate-blink inline-block"></span>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 gap-4">
          {/* Skills Bento Cell */}
          <section id="skills" className="bg-surface-container-low p-6 rounded-xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-xl" data-icon="terminal">terminal</span>
              <h2 className="text-lg font-bold font-headline uppercase tracking-wide">Core Stack</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg font-label text-xs text-primary-dim border border-primary/10">PYTHON</span>
              <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg font-label text-xs text-on-surface-variant">JAVA</span>
              <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg font-label text-xs text-on-surface-variant">JAVASCRIPT</span>
              <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg font-label text-xs text-secondary">AGENTIC RAG</span>
              <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg font-label text-xs text-on-surface-variant">REST APIS</span>
              <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg font-label text-xs text-on-surface-variant">SYSTEM DESIGN</span>
              <span className="bg-surface-container-highest px-3 py-1.5 rounded-lg font-label text-xs text-on-surface-variant">SQL</span>
            </div>
          </section>

          {/* Experience Bento Cells */}
          <section id="experience" className="space-y-4">
            <div className="bg-surface-container-low p-6 rounded-xl border-l-2 border-primary">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">ProductSquads</h3>
                <span className="font-label text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded">NOV 25 - PRESENT</span>
              </div>
              <p className="font-label text-xs text-on-surface-variant mb-3">ASSOCIATE AI ENGINEER</p>
              <p className="text-sm text-on-surface-variant leading-snug">
                Built a production-grade agentic RAG system using a planner-executor architecture. 
                Implemented multi-query + RRF, SQL generation, and MCP tool calls. Model routing across specialized and reasoning LLMs.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-xl">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">Valens Datalabs</h3>
                <span className="font-label text-[10px] text-neutral-500 uppercase">JAN 25 - MAY 25</span>
              </div>
              <p className="font-label text-xs text-on-surface-variant mb-3">JAVA BACKEND INTERN</p>
              <p className="text-sm text-on-surface-variant leading-snug">
                Enhanced APIs for Coderscout.io. Built dynamic CRUD REST endpoints and schemas with flexible validation, custom exceptions, and dashboard integrations.
              </p>
            </div>
          </section>

          {/* Projects Bento Grid */}
          <section id="projects" className="grid grid-cols-1 gap-4">
            <a href="https://github.com/Mitansh2005/CulinaryConnect" target="_blank" rel="noreferrer" className="group bg-surface-container-low rounded-xl overflow-hidden relative aspect-video block">
              <img 
                alt="CulinaryConnect" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" 
                src={imgCulinaryConnect}
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-background via-background/40 to-transparent">
                <h3 className="text-xl font-bold mb-1">CulinaryConnect</h3>
                <p className="text-sm text-on-surface-variant">Django &bull; PostgreSQL &bull; WebSockets</p>
              </div>
            </a>
            
            <a href="https://github.com/Mitansh2005/AI-Interview-Platform-Frontend" target="_blank" rel="noreferrer" className="group bg-surface-container-low rounded-xl overflow-hidden relative aspect-video block">
              <img 
                alt="AI Interview Platform" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" 
                src={imgAiInterview}
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-background via-background/40 to-transparent">
                <h3 className="text-xl font-bold mb-1">AI-Native Interview Platform</h3>
                <p className="text-sm text-on-surface-variant">React &bull; FastAPI &bull; PostgreSQL</p>
              </div>
            </a>
          </section>

          {/* Contact/Socials Cell */}
          <section className="bg-surface-container-high p-6 rounded-xl flex justify-around items-center">
            <a className="flex flex-col items-center gap-2 group" href="mailto:mitanshpithadia76@gmail.com">
              <span className="material-symbols-outlined text-neutral-500 group-hover:text-primary transition-colors" data-icon="mail">mail</span>
              <span className="font-label text-[10px] text-neutral-500 group-hover:text-primary transition-colors">EMAIL</span>
            </a>
            <div className="w-px h-8 bg-white/5" />
            <a className="flex flex-col items-center gap-2 group" href="https://github.com/Mitansh2005" target="_blank" rel="noreferrer">
              <span className="material-symbols-outlined text-neutral-500 group-hover:text-primary transition-colors" data-icon="code">code</span>
              <span className="font-label text-[10px] text-neutral-500 group-hover:text-primary transition-colors">GITHUB</span>
            </a>
            <div className="w-px h-8 bg-white/5" />
            <a className="flex flex-col items-center gap-2 group" href="https://linkedin.com/in/mitanshpithadia" target="_blank" rel="noreferrer">
              <span className="material-symbols-outlined text-neutral-500 group-hover:text-primary transition-colors" data-icon="person">person</span>
              <span className="font-label text-[10px] text-neutral-500 group-hover:text-primary transition-colors">LINKEDIN</span>
            </a>
          </section>
        </div>
      </main>

      {/* Footer Shell */}
      <footer className="w-full py-12 bg-neutral-950 border-t border-white/5 mt-12 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-mono text-xs text-neutral-500 tracking-tighter">© 2026 MITANSH PITHADIA // ASSOCIATE AI ENGINEER</p>
          <div className="flex gap-8 font-mono text-xs text-neutral-500 tracking-tighter">
            <a className="hover:text-neutral-100 transition-colors underline-offset-4 hover:underline" href="https://github.com/Mitansh2005" target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:text-neutral-100 transition-colors underline-offset-4 hover:underline" href="https://linkedin.com/in/mitanshpithadia" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* BottomNavBar Shell */}
      <nav className="md:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-neutral-900/80 backdrop-blur-2xl rounded-full px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.8)] border border-white/10">
        <a className="bg-cyan-500/20 text-cyan-400 rounded-full p-3 transition-all duration-200 scale-95 active:scale-90 flex items-center justify-center" href="#profile">
          <span className="material-symbols-outlined" data-icon="person">person</span>
        </a>
        <a className="text-neutral-500 p-3 hover:bg-neutral-800 hover:text-neutral-200 transition-all duration-200 scale-95 active:scale-90 flex items-center justify-center rounded-full" href="#experience">
          <span className="material-symbols-outlined" data-icon="bolt">bolt</span>
        </a>
        <a className="text-neutral-500 p-3 hover:bg-neutral-800 hover:text-neutral-200 transition-all duration-200 scale-95 active:scale-90 flex items-center justify-center rounded-full" href="#projects">
          <span className="material-symbols-outlined" data-icon="code">code</span>
        </a>
        <a className="text-neutral-500 p-3 hover:bg-neutral-800 hover:text-neutral-200 transition-all duration-200 scale-95 active:scale-90 flex items-center justify-center rounded-full" href="mailto:mitanshpithadia76@gmail.com">
          <span className="material-symbols-outlined" data-icon="mail">mail</span>
        </a>
      </nav>
    </>
  );
}

export default App;
