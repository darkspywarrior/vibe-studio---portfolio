
import React from 'react';
import { motion } from 'framer-motion';
import { analyticsService } from '../services/analyticsService';

const Reports: React.FC = () => {
  const reports = analyticsService.getReports();

  return (
    <div className="max-w-4xl mx-auto space-y-20">
      <header className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
           <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
           <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-zinc-600">AI Intelligence Core</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tighter">Automated Reviews</h1>
        <p className="text-zinc-500 text-lg">Synthesized engineering logs providing high-level focus reports.</p>
      </header>

      <div className="space-y-16">
        {reports.map((report, idx) => (
          <motion.article
            key={report.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-12 border border-zinc-900 space-y-8 hover:bg-zinc-900/10 transition-colors"
          >
            <div className="flex justify-between items-center">
               <span className="text-[10px] uppercase tracking-widest font-bold text-indigo-500 bg-indigo-500/10 px-3 py-1 rounded">[{report.period}]</span>
               <span className="font-mono text-xs text-zinc-600">{report.date}</span>
            </div>
            
            <div className="space-y-4">
               <p className="text-2xl font-bold tracking-tight leading-snug">
                 {report.summary}
               </p>
               <ul className="space-y-2">
                 {report.keyAchievements.map((item, i) => (
                   <li key={i} className="text-sm text-zinc-400 flex items-center gap-4">
                      <span className="text-zinc-700">/</span> {item}
                   </li>
                 ))}
               </ul>
            </div>

            <div className="pt-8 border-t border-zinc-900 grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="space-y-4">
                  <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest text-zinc-700">
                     <span>Building vs Learning</span>
                     <span>{report.focusRatio.building}% / {report.focusRatio.learning}%</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-900 flex">
                     <div className="h-full bg-white" style={{ width: `${report.focusRatio.building}%` }} />
                     <div className="h-full bg-indigo-500" style={{ width: `${report.focusRatio.learning}%` }} />
                  </div>
               </div>
               <div className="flex items-center justify-end gap-6">
                  <div className="text-right">
                     <p className="text-[9px] uppercase tracking-widest font-bold text-zinc-700 mb-1">Velocity Score</p>
                     <p className="text-2xl font-mono font-bold">{report.velocityScore}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center">
                     <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                     </svg>
                  </div>
               </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="flex justify-center pt-20">
         <button className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 hover:text-white transition-all border-b border-transparent hover:border-white pb-2">
           Load Full Report History (JSON)
         </button>
      </div>
    </div>
  );
};

export default Reports;
