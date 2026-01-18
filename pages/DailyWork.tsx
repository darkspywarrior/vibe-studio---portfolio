
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LOGS = [
  {
    date: '2024.05.24',
    title: 'Kernel Optimization & Visual Systems',
    tasks: [
      'Refactored WebGL shaders for high-DPI displays',
      'Implemented debounced polling for GitHub API integration',
      'Reduced initial bundle size by 18% via lazy-loading route patterns'
    ],
    category: 'Engineering',
    intelligence: { complexity: 8, type: 'refactor' }
  },
  {
    date: '2024.05.23',
    title: 'Blockchain Security Audit Preparation',
    tasks: [
      'Documented internal storage slots for Astra DEX upgradeable proxy',
      'Wrote property-based tests for invariant verification',
      'Drafted Spanish technical brief for EMEA stakeholders'
    ],
    category: 'Protocol',
    intelligence: { complexity: 9, type: 'security' }
  },
  {
    date: '2024.05.21',
    title: 'Natural Language Processing Experiment',
    tasks: [
      'Tested transformer-based translation latency on edge devices',
      'Developed creative writing narrative for "The Silent Node"',
      'Benchmarked PostgreSQL full-text search vs Meilisearch'
    ],
    category: 'Language',
    intelligence: { complexity: 6, type: 'experiment' }
  }
];

const DailyWork: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-24 py-10">
      <header className="flex flex-col md:flex-row justify-between items-end gap-10">
        <div>
          <h1 className="text-5xl font-black tracking-tighter mb-4">SYSTEM_LOGS</h1>
          <p className="text-zinc-500 text-lg font-medium">Daily operational telemetry and factual technical reflections.</p>
        </div>
        <Link to="/analytics" className="text-[10px] uppercase tracking-widest font-black border border-zinc-800 px-8 py-3 hover:bg-white hover:text-black transition-all">
          VIEW_SYSTEM_INSIGHTS
        </Link>
      </header>

      <div className="space-y-32">
        {LOGS.map((log, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-12"
          >
            <div className="col-span-1 space-y-6">
              <span className="font-mono text-[11px] tracking-[0.3em] font-black text-zinc-700 uppercase">{log.date}</span>
              <div className="space-y-2">
                 <p className="text-[9px] uppercase font-black text-zinc-800 tracking-widest">INTENSITY_SCORE</p>
                 <div className="flex gap-0.5">
                    {[...Array(10)].map((_, i) => (
                      <div key={i} className={`w-1 h-4 ${i < log.intelligence.complexity ? 'bg-indigo-500' : 'bg-zinc-900'}`} />
                    ))}
                 </div>
              </div>
            </div>
            <div className="col-span-3 space-y-8">
              <h3 className="text-3xl font-black tracking-tighter">{log.title}</h3>
              <div className="flex gap-3 mb-4">
                 <span className="text-[10px] font-mono font-black text-indigo-500 border border-indigo-500/20 px-3 py-1 rounded">[{log.category}]</span>
                 <span className="text-[10px] font-mono font-black text-zinc-600 border border-zinc-800 px-3 py-1 rounded">[{log.intelligence.type}]</span>
              </div>
              <ul className="space-y-6">
                {log.tasks.map((task, ti) => (
                  <li key={ti} className="text-sm text-zinc-400 flex items-start gap-4 leading-relaxed font-medium">
                    <span className="text-zinc-700 mt-1 font-mono">#</span> {task}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DailyWork;
