
import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_DOMAINS } from '../constants';

const Skills: React.FC = () => {
  // Color mapping for domains to make them visually distinct and "fun"
  const domainMeta = [
    { color: 'text-indigo-500', bg: 'bg-indigo-500/5', border: 'border-indigo-500/20', shadow: 'shadow-indigo-500/10' },
    { color: 'text-emerald-500', bg: 'bg-emerald-500/5', border: 'border-emerald-500/20', shadow: 'shadow-emerald-500/10' },
    { color: 'text-amber-500', bg: 'bg-amber-500/5', border: 'border-amber-500/20', shadow: 'shadow-amber-500/10' },
  ];

  return (
    <div className="max-w-[1600px] mx-auto space-y-24 py-20 px-6">
      {/* Dynamic Header */}
      <header className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-20">
        <div className="max-w-3xl space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse" />
            <span className="text-[11px] font-black tracking-[0.5em] text-zinc-600 uppercase">Expertise_Dashboard // v3.2</span>
          </motion.div>
          <h1 className="text-7xl md:text-[9rem] font-black tracking-tighter uppercase leading-[0.8] select-none">
            Core<br/><span className="text-zinc-800">Capability.</span>
          </h1>
          <p className="text-zinc-500 text-xl font-medium max-w-xl leading-snug">
            A visual breakdown of system proficiencies. Interactive telemetry nodes demonstrating technical depth across multiple domains.
          </p>
        </div>

        <div className="flex gap-6">
           <div className="bg-zinc-900/50 backdrop-blur-md border border-white/5 p-8 rounded-2xl text-center min-w-[180px]">
              <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-2">Build_Integrity</p>
              <p className="text-4xl font-mono text-white font-black">98.4%</p>
           </div>
           <div className="bg-zinc-900/50 backdrop-blur-md border border-white/5 p-8 rounded-2xl text-center min-w-[180px]">
              <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-2">Node_Status</p>
              <p className="text-4xl font-mono text-emerald-500 font-black">STABLE</p>
           </div>
        </div>
      </header>

      {/* Bento Grid Skills Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Domain 01: Software Engineering (Large Featured Box) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-8 bg-zinc-900/30 border border-white/5 rounded-[2.5rem] p-12 relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-700 shadow-2xl"
        >
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-indigo-500">
              <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
            </svg>
          </div>

          <div className="relative z-10 space-y-12">
            <div className="space-y-2">
              <span className="text-[10px] font-black tracking-[0.4em] text-indigo-500 uppercase">System_Core</span>
              <h2 className="text-5xl font-black text-white uppercase tracking-tighter">{SKILL_DOMAINS[0].title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {SKILL_DOMAINS[0].skills.map((skill, i) => (
                <div key={skill.name} className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-zinc-300 uppercase tracking-widest">{skill.name}</span>
                    <span className="font-mono text-[10px] text-indigo-400 font-black">{skill.level}%_LOAD</span>
                  </div>
                  <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, delay: 0.1 * i }}
                      className="h-full bg-indigo-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Info Box: Verification (Small Accent Box) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-4 bg-indigo-600 rounded-[2.5rem] p-12 flex flex-col justify-between text-white shadow-2xl group"
        >
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
               <span className="font-black text-xs text-white">i</span>
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">Logic_Verification Consensus</h3>
          </div>
          <p className="text-indigo-100 text-sm font-medium leading-relaxed">
            Every metric displayed is cross-referenced against production code commits, smart contract audits, and verified linguistic reviews.
          </p>
          <div className="flex justify-between items-end pt-8 border-t border-white/20">
            <span className="text-[10px] font-black uppercase tracking-widest">Protocol: Verified</span>
            <span className="text-4xl font-mono font-black opacity-20 group-hover:opacity-100 transition-opacity">0x44</span>
          </div>
        </motion.div>

        {/* Domain 02: Blockchain & Web3 (Medium Box) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-6 bg-zinc-900/30 border border-white/5 rounded-[2.5rem] p-12 group hover:border-emerald-500/30 transition-all duration-700 shadow-2xl"
        >
          <div className="space-y-12">
            <div className="space-y-2">
              <span className="text-[10px] font-black tracking-[0.4em] text-emerald-500 uppercase">Distributed_Nodes</span>
              <h2 className="text-4xl font-black text-white uppercase tracking-tighter">{SKILL_DOMAINS[1].title}</h2>
            </div>
            <div className="space-y-10">
              {SKILL_DOMAINS[1].skills.map((skill, i) => (
                <div key={skill.name} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{skill.name}</span>
                    <span className="font-mono text-[10px] text-emerald-500">{skill.level}%</span>
                  </div>
                  <div className="h-px w-full bg-emerald-500/10 relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      className="absolute inset-0 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Domain 03: Linguistics & Narrative (Medium Box) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-6 bg-zinc-900/30 border border-white/5 rounded-[2.5rem] p-12 group hover:border-amber-500/30 transition-all duration-700 shadow-2xl"
        >
          <div className="space-y-12">
            <div className="space-y-2">
              <span className="text-[10px] font-black tracking-[0.4em] text-amber-500 uppercase">Linguistic_Processor</span>
              <h2 className="text-4xl font-black text-white uppercase tracking-tighter">{SKILL_DOMAINS[2].title}</h2>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {SKILL_DOMAINS[2].skills.map((skill, i) => (
                <div key={skill.name} className="p-6 bg-black/40 rounded-2xl border border-white/5 group-hover:border-amber-500/10 transition-colors">
                  <p className="text-[10px] font-black text-zinc-600 uppercase mb-4 tracking-widest">{skill.name}</p>
                  <p className="text-3xl font-mono text-white font-black">{skill.level}%</p>
                  <div className="mt-4 flex gap-1">
                     {[...Array(5)].map((_, j) => (
                       <div key={j} className={`h-1 flex-grow rounded-full ${j < (skill.level / 20) ? 'bg-amber-500' : 'bg-zinc-800'}`} />
                     ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Fun Interactive Quote Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-12 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.1),transparent)] border border-white/5 rounded-[3rem] p-16 flex flex-col md:flex-row items-center justify-between gap-12 group"
        >
          <div className="flex-1 space-y-6">
            <p className="text-4xl md:text-5xl font-black text-zinc-300 tracking-tighter leading-[1.1]">
              "Complexity is the <span className="text-white">Enemy</span>. Simplicity is the <span className="text-indigo-500">Goal</span>. Code is the <span className="text-zinc-500">Medium</span>."
            </p>
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-zinc-800" />
              <span className="text-[11px] font-black tracking-[0.4em] text-zinc-600 uppercase">Operating_System_v3.8</span>
            </div>
          </div>
          <div className="flex-shrink-0 flex items-center justify-center w-48 h-48 bg-zinc-900 rounded-full border border-white/5 relative">
             <div className="absolute inset-4 rounded-full border border-indigo-500/20 border-dashed animate-[spin_10s_linear_infinite]" />
             <div className="absolute inset-8 rounded-full border border-indigo-500/10" />
             <span className="text-[10px] font-black tracking-[0.2em] text-indigo-500 uppercase">Core_Sync</span>
          </div>
        </motion.div>
      </div>

      {/* Verification Legend */}
      <footer className="pt-20 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex gap-12">
          <div className="space-y-1">
             <p className="text-[9px] font-black text-zinc-700 uppercase tracking-widest">Active_Repos</p>
             <p className="text-2xl font-mono text-white">0x2A</p>
          </div>
          <div className="space-y-1">
             <p className="text-[9px] font-black text-zinc-700 uppercase tracking-widest">Sync_Latency</p>
             <p className="text-2xl font-mono text-white">12ms</p>
          </div>
          <div className="space-y-1">
             <p className="text-[9px] font-black text-zinc-700 uppercase tracking-widest">Domain_Count</p>
             <p className="text-2xl font-mono text-indigo-500">03</p>
          </div>
        </div>
        <div className="text-right">
           <p className="text-[10px] font-black tracking-[0.5em] text-zinc-800 uppercase">Consensus: Verified_ Madrid_Node_ES</p>
        </div>
      </footer>
    </div>
  );
};

export default Skills;
