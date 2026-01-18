
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useViewMode } from '../components/ViewContext';

const LiveLanguage: React.FC = () => {
  const { setActivityType, setIntensity } = useViewMode();
  
  useEffect(() => {
    setActivityType('language');
    setIntensity(0.4);
    return () => { setActivityType('none'); setIntensity(0.2); };
  }, []);

  const stats = [
    { label: 'Words Translated Today', val: '4,520' },
    { label: 'Transcription Avg Confidence', val: '99.2%' },
    { label: 'Active Sessions', val: '2' },
    { label: 'Latency (Avg)', val: '140ms' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-24 py-10">
      <header className="space-y-4">
        <h1 className="text-5xl font-black tracking-tighter">Linguistic Processing</h1>
        <p className="text-zinc-500 text-lg">Real-time transcription streams and cross-language technical reviews.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-1 bg-zinc-900 border border-zinc-900">
        {stats.map(s => (
          <div key={s.label} className="bg-black p-8 text-center space-y-2">
            <p className="text-[9px] font-black uppercase tracking-widest text-zinc-700">{s.label}</p>
            <p className="text-2xl font-black">{s.val}</p>
          </div>
        ))}
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-20">
         <div className="space-y-10">
            <h2 className="text-xs uppercase tracking-[0.3em] font-black text-zinc-800">Usage by Language</h2>
            <div className="space-y-8">
               {[
                 { lang: 'English', val: 92 },
                 { lang: 'Spanish', val: 88 },
                 { lang: 'Rust/C (Low Level)', val: 45 },
                 { lang: 'Solidity', val: 65 }
               ].map(l => (
                 <div key={l.lang}>
                    <div className="flex justify-between items-end mb-2">
                       <span className="text-xs font-black uppercase tracking-widest text-zinc-500">{l.lang}</span>
                       <span className="font-mono text-xs">{l.val}% Activity</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-px">
                       <motion.div 
                         initial={{ width: 0 }}
                         whileInView={{ width: `${l.val}%` }}
                         transition={{ duration: 1.5 }}
                         className="h-full bg-pink-500"
                       />
                    </div>
                 </div>
               ))}
            </div>
         </div>
         <div className="p-12 border border-zinc-900 bg-zinc-950/20 flex flex-col justify-center items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full border border-pink-500/30 flex items-center justify-center animate-ping">
               <div className="w-4 h-4 rounded-full bg-pink-500" />
            </div>
            <h3 className="text-xl font-black tracking-tight uppercase">Live Transcription Active</h3>
            <p className="text-xs text-zinc-500 font-medium leading-relaxed">
              Currently processing a 45-minute technical briefing regarding zero-knowledge implementation strategies. ES (Spain) -> EN (Global).
            </p>
         </div>
      </section>
    </div>
  );
};

export default LiveLanguage;
