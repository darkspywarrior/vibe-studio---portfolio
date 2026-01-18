
import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500/40 selection:text-white">
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        {children}
      </motion.main>
      
      <footer className="mt-60 border-t border-white/5 py-24 px-6 sm:px-12 bg-black relative z-20">
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-start gap-20">
          <div className="space-y-6 max-w-xl">
            <p className="text-[11px] font-black tracking-[0.5em] text-indigo-500 uppercase">Systems_Architect_Node_V3</p>
            <p className="text-zinc-600 text-sm leading-relaxed font-medium">
              High-integrity infrastructure for software, blockchain, and linguistic systems. 
              Designed and deployed with precision. Madrid, Spain / Distributed.
            </p>
          </div>
          <div className="flex gap-24">
             <div className="space-y-2">
                <p className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Build_Version</p>
                <p className="text-[11px] font-mono text-zinc-500">3.8.42_STABLE</p>
             </div>
             <div className="space-y-2">
                <p className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Sync_Timestamp</p>
                <p className="text-[11px] font-mono text-zinc-500 uppercase">{new Date().toLocaleTimeString()}_Z</p>
             </div>
             <div className="space-y-2">
                <p className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Uptime</p>
                <p className="text-[11px] font-mono text-emerald-500 font-bold">100%</p>
             </div>
          </div>
        </div>
        <div className="max-w-[1800px] mx-auto mt-20 pt-10 border-t border-white/5">
           <p className="text-[9px] font-black text-zinc-900 uppercase tracking-[1em] text-center">Protocol_Consensus_Active</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
