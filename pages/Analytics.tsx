
import React from 'react';
import { motion } from 'framer-motion';
import { analyticsService } from '../services/analyticsService';
import { useViewMode } from '../components/ViewContext';

const Analytics: React.FC = () => {
  const { mode } = useViewMode();
  const dsa = analyticsService.getLeetCodeData();
  const insights = analyticsService.getAIInsights();
  const reports = analyticsService.getReports();
  const langImpact = analyticsService.getLanguageImpactData();

  const totalDSA = dsa.difficulty.easy + dsa.difficulty.medium + dsa.difficulty.hard;
  const maxCommits = Math.max(...langImpact.map(l => l.commitCount));

  return (
    <div className="max-w-[1600px] mx-auto space-y-32 pb-40 px-6">
      <header className="flex flex-col lg:flex-row justify-between items-end gap-12 pt-10">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
             <span className="text-[11px] font-black tracking-[0.5em] text-zinc-600 uppercase">Intelligence_Engine / Analytical_Core</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">Systems<br/><span className="text-zinc-800">Telemetry.</span></h1>
          <p className="text-zinc-500 text-xl font-medium max-w-2xl leading-tight">
            Comprehensive audit of cross-domain operational velocity, cognitive load distribution, and linguistic node impact.
          </p>
        </div>
        
        <div className="flex gap-4 p-2 bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-3xl">
           <div className="px-10 py-6 bg-black/40 border border-white/5 rounded-2xl text-center min-w-[180px]">
              <p className="text-[9px] font-black text-zinc-600 uppercase mb-2 tracking-widest">Consistency</p>
              <p className="text-3xl font-mono text-emerald-500 font-black">98.4%</p>
           </div>
           <div className="px-10 py-6 bg-black/40 border border-white/5 rounded-2xl text-center min-w-[180px]">
              <p className="text-[9px] font-black text-zinc-600 uppercase mb-2 tracking-widest">Avg_Velocity</p>
              <p className="text-3xl font-mono text-white font-black">0.82 op/h</p>
           </div>
        </div>
      </header>

      {/* Language Impact Analysis: New Bento Section */}
      <section className="space-y-12">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-6">
          <h2 className="text-[11px] font-black tracking-[0.5em] text-zinc-800 uppercase">Linguistic_Impact / Code_Complexity</h2>
          <span className="text-[9px] font-mono text-zinc-700">NODE_WEIGHT_CALIBRATION: ACTIVE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-8 bg-zinc-900/20 border border-white/5 rounded-[2.5rem] p-12 space-y-16 group"
          >
            <div className="grid grid-cols-1 gap-12">
              {langImpact.map((item, idx) => (
                <div key={item.language} className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-4">
                      <span className={`w-2 h-2 rounded-full ${item.color}`} />
                      <span className="text-lg font-black tracking-tight text-white uppercase">{item.language}</span>
                    </div>
                    <div className="flex gap-12 items-baseline">
                      <div className="text-right">
                        <p className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Complexity</p>
                        <p className="text-lg font-mono text-zinc-400 font-bold">{item.avgComplexity.toFixed(1)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Commits</p>
                        <p className="text-lg font-mono text-white font-black">{item.commitCount}</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden flex">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(item.commitCount / maxCommits) * 100}%` }}
                      transition={{ duration: 1.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-full ${item.color} rounded-full opacity-80 group-hover:opacity-100 transition-opacity`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="flex-1 bg-indigo-600 rounded-[2.5rem] p-10 flex flex-col justify-between text-white shadow-2xl">
               <div className="space-y-4">
                  <p className="text-[9px] font-black tracking-widest uppercase opacity-60">Impact_Correlation</p>
                  <h3 className="text-3xl font-black tracking-tighter uppercase leading-none">Linguistic Depth vs. System Load</h3>
               </div>
               <p className="text-indigo-100 text-sm font-medium leading-relaxed">
                 Higher complexity scores in Solidity and Rust reflect the deep auditing and security protocols required for EVM deployments and systems-level memory management.
               </p>
               <div className="pt-8 border-t border-white/20 flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest">Sync: Optimal</span>
                  <span className="text-5xl font-mono font-black opacity-20 group-hover:opacity-100">0x64</span>
               </div>
            </div>
            
            <div className="h-40 bg-zinc-900/50 backdrop-blur-md border border-white/5 rounded-[2rem] p-8 flex items-center justify-between">
               <div className="space-y-1">
                  <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Analyzed_Lines</p>
                  <p className="text-4xl font-black font-mono">1.2M+</p>
               </div>
               <div className="w-px h-12 bg-zinc-800" />
               <div className="space-y-1 text-right">
                  <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Impact_Index</p>
                  <p className="text-4xl font-black font-mono text-emerald-500">A+</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Intelligence Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800 overflow-hidden rounded-3xl shadow-2xl">
        {insights.map((insight, idx) => (
          <motion.div 
            key={insight.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-16 bg-black flex flex-col justify-between min-h-[300px] group hover:bg-zinc-950 transition-colors"
          >
             <div className="space-y-6">
                <div className="flex justify-between items-center">
                   <h3 className="text-[10px] font-black tracking-[0.3em] text-zinc-700 group-hover:text-indigo-500 transition-colors uppercase">
                     {insight.title}
                   </h3>
                   <div className={`px-4 py-1.5 text-[10px] font-mono rounded-full border ${
                     insight.trend === 'up' ? 'border-emerald-500/20 text-emerald-500 bg-emerald-500/5' : 'border-zinc-800 text-zinc-500'
                   }`}>
                     {insight.metric}
                   </div>
                </div>
                <p className="text-xl text-zinc-400 font-medium leading-snug tracking-tight">
                  {insight.description}
                </p>
             </div>
             <div className="w-full h-[1px] bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900" />
          </motion.div>
        ))}
      </div>

      {/* DSA Telemetry Block */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start pt-20">
        <div className="lg:col-span-4 space-y-12">
          <div className="space-y-4">
            <h2 className="text-[11px] font-black tracking-[0.5em] text-zinc-800 uppercase">Problem_Solving / Quantitative</h2>
            <div className="flex items-baseline gap-6">
              <span className="text-[10rem] font-black tracking-tighter text-white leading-none">{dsa.totalSolved}</span>
              <span className="text-[11px] font-mono text-zinc-700 uppercase tracking-widest font-black">SOLVED_UNITS</span>
            </div>
          </div>

          <div className="space-y-12">
            {[
              { label: 'SIMPLE_LOGIC', val: dsa.difficulty.easy, color: 'bg-emerald-500' },
              { label: 'COMPLEX_SYSTEMS', val: dsa.difficulty.medium, color: 'bg-amber-500' },
              { label: 'ELITE_PROTOCOLS', val: dsa.difficulty.hard, color: 'bg-rose-500' }
            ].map(item => (
              <div key={item.label} className="space-y-5">
                <div className="flex justify-between items-end">
                   <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 font-bold">{item.label}</span>
                   <span className="font-mono text-sm text-white font-black">{item.val}</span>
                </div>
                <div className="w-full bg-zinc-900 h-1.5 relative rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ x: '-100%' }}
                     whileInView={{ x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                     className={`absolute inset-0 ${item.color}`}
                     style={{ width: `${(item.val / totalDSA) * 100}%` }}
                   />
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 p-16 bg-zinc-950/40 border border-zinc-900 rounded-[3rem] relative overflow-hidden"
        >
           <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none" />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10">
              {Object.entries(dsa.topics).map(([topic, count]) => (
                <div key={topic} className="space-y-4">
                   <div className="flex justify-between items-center text-[10px] font-black tracking-widest text-zinc-700 uppercase font-bold">
                      <span>{topic}</span>
                      <span className="font-mono text-zinc-500">{count}%_SYNC</span>
                   </div>
                   <div className="h-[2px] w-full bg-zinc-900 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${count}%` }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className="h-full bg-indigo-500/40"
                      />
                   </div>
                </div>
              ))}
           </div>
           <div className="mt-24 pt-10 border-t border-zinc-900 flex justify-between items-end">
              <div className="space-y-2">
                 <p className="text-[9px] font-black text-zinc-800 uppercase tracking-[0.5em]">Topic_Heatmap_Visualizer</p>
                 <p className="text-[11px] font-mono text-zinc-700 font-bold">CALIBRATION_0x442_READY</p>
              </div>
              <div className="h-16 w-px bg-zinc-900" />
           </div>
        </motion.div>
      </section>

      {/* Report Summary Block */}
      <section className="space-y-16 pt-20">
         <div className="flex items-center justify-between border-b border-zinc-900 pb-6">
           <h2 className="text-[11px] font-black tracking-[0.5em] text-zinc-800 uppercase">System_Performance_Logs</h2>
           <span className="text-[9px] font-mono text-zinc-700">VERSION: 3.8.STABLE</span>
         </div>
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {reports.map((report) => (
               <div key={report.id} className="p-16 bg-zinc-950/20 border border-white/5 rounded-[2.5rem] hover:bg-zinc-900/30 transition-all space-y-12 group shadow-xl">
                  <div className="flex justify-between items-center">
                     <span className="text-[11px] font-mono text-zinc-600 font-black uppercase tracking-widest">{report.date}</span>
                     <span className="px-5 py-2 text-[10px] font-black tracking-widest bg-indigo-500/5 border border-indigo-500/20 text-indigo-400 rounded-full">{report.period}</span>
                  </div>
                  <p className="text-3xl font-black leading-[1.1] text-zinc-300 group-hover:text-white transition-colors tracking-tighter">
                    {report.summary}
                  </p>
                  <div className="grid grid-cols-3 gap-10 pt-12 border-t border-white/5">
                     <div className="space-y-2">
                        <p className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Velocity</p>
                        <p className="text-4xl font-mono font-black text-white">{report.velocityScore}</p>
                     </div>
                     <div className="space-y-2">
                        <p className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Efficiency</p>
                        <p className="text-4xl font-mono font-black text-emerald-500">{Math.round(report.velocityScore * 0.95)}%</p>
                     </div>
                     <div className="space-y-2 text-right">
                        <p className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Tier</p>
                        <p className="text-4xl font-mono font-black text-zinc-500">L1</p>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* EXTENDED_TELEMETRY: System RAW access */}
      {mode === 'EXTENDED' && (
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-40 border-t border-zinc-900 space-y-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             {[
               { l: 'CORE_TEMP', v: 'OPTIMAL', c: 'text-emerald-500' },
               { l: 'NODE_LOAD', v: '22.4%', c: 'text-white' },
               { l: 'MEMORY_ALLOC', v: 'STABLE', c: 'text-white' },
               { l: 'UPTIME_SIGNAL', v: 'SYNCED', c: 'text-indigo-500' }
             ].map(s => (
               <div key={s.l} className="bg-zinc-950 p-12 space-y-4 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-black text-zinc-800 uppercase tracking-[0.3em]">{s.l}</p>
                  <p className={`text-4xl font-mono font-black ${s.c} tracking-tighter`}>{s.v}</p>
               </div>
             ))}
          </div>

          <div className="p-16 bg-black border border-zinc-900 rounded-[2rem] font-mono text-[11px] text-zinc-700 leading-relaxed overflow-x-auto whitespace-nowrap shadow-inner">
             {`// RAW_DATA_STREAM_NODE_01_RECOVERY_INITIALIZED
             [SYSTEM] : Pinging edge location (Madrid_ES)... 200 OK
             [SYSTEM] : Loading binary protocols for blockchain auditing... COMPLETE
             [SYSTEM] : Semantic analysis engine reporting high confidence in translation streams.
             [SYSTEM] : Consistency levels within 1.2% threshold of quarterly mean.
             [SYSTEM] : Language impact analysis completed. Correlation detected between Solidity audits and high complexity intervals.
             // END_OF_LOG`}
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default Analytics;
