
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { ViewProvider } from './components/ViewContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import GithubLive from './pages/GithubLive';
import Blogs from './pages/Blogs';
import DailyWork from './pages/DailyWork';
import Contact from './pages/Contact';
import Certifications from './pages/Certifications';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import ActivityStream from './pages/ActivityStream';
import LiveBlockchain from './pages/LiveBlockchain';
import LiveLanguage from './pages/LiveLanguage';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/skills" element={<Layout><Skills /></Layout>} />
        <Route path="/projects" element={<Layout><Projects /></Layout>} />
        <Route path="/analytics" element={<Layout><Analytics /></Layout>} />
        <Route path="/github-live" element={<Layout><GithubLive /></Layout>} />
        <Route path="/live-code" element={<Layout><GithubLive /></Layout>} />
        <Route path="/activity-stream" element={<Layout><ActivityStream /></Layout>} />
        <Route path="/live-blockchain" element={<Layout><LiveBlockchain /></Layout>} />
        <Route path="/live-language" element={<Layout><LiveLanguage /></Layout>} />
        <Route path="/live-blogs" element={<Layout><Blogs /></Layout>} />
        <Route path="/daily-work" element={<Layout><DailyWork /></Layout>} />
        <Route path="/certifications" element={<Layout><Certifications /></Layout>} />
        <Route path="/blogs" element={<Layout><Blogs /></Layout>} />
        <Route path="/reports" element={<Layout><Reports /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
      </Routes>
    </AnimatePresence>
  );
};

const About = () => (
  <div className="max-w-5xl mx-auto space-y-24 py-10">
    <header>
      <h1 className="text-5xl font-black tracking-tighter mb-4 uppercase">System_Logic</h1>
      <p className="text-zinc-500 text-lg">The philosophy governing the engineering node.</p>
    </header>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
      <div className="space-y-8 text-zinc-400 text-lg leading-relaxed font-medium">
        <p>
          Operating as a solo architect specializing in high-integrity systems. Primary objective: Complexity Reduction—synthesizing resilient paths through the intersection of code and human language.
        </p>
        <p>
          Expertise spans core software engineering, EVM security protocols, and linguistic computation. Logic is verified, trustless, and perpetually auditable.
        </p>
      </div>
      <div className="space-y-12">
        <div className="border-l border-zinc-900 pl-8 space-y-2">
           <h3 className="text-white font-black text-xs uppercase tracking-widest">01 / Logic_Dominance</h3>
           <p className="text-[11px] text-zinc-600 font-bold uppercase tracking-widest">Every decision is data-justified.</p>
        </div>
        <div className="border-l border-zinc-900 pl-8 space-y-2">
           <h3 className="text-white font-black text-xs uppercase tracking-widest">02 / Continuous_Audit</h3>
           <p className="text-[11px] text-zinc-600 font-bold uppercase tracking-widest">Security as the foundational layer.</p>
        </div>
        <div className="border-l border-zinc-900 pl-8 space-y-2">
           <h3 className="text-white font-black text-xs uppercase tracking-widest">03 / Dual_Proficiency</h3>
           <p className="text-[11px] text-zinc-600 font-bold uppercase tracking-widest">Fluid across ES/EN/Rust/Solidity.</p>
        </div>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <ViewProvider>
      <Router>
        <AnimatedRoutes />
      </Router>
    </ViewProvider>
  );
};

export default App;
