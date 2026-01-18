
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Scene3D from '../components/Scene3D';

const Home: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[800px] flex items-center bg-black overflow-hidden">
      {/* 3D Core Layer */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
        <Scene3D />
      </div>

      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-12"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-px bg-indigo-500" />
                 <span className="text-[10px] font-black tracking-[0.5em] text-zinc-600 uppercase">
                   Professional Grade / Unified Node
                 </span>
              </div>
              <h1 className="text-[10vw] font-black tracking-tighter leading-[0.8] text-white select-none">
                Systems<span className="text-zinc-800">.</span><br/>
                <span className="text-indigo-600">Architect</span>
              </h1>
            </div>

            <p className="text-xl md:text-3xl text-zinc-400 max-w-2xl font-medium leading-[1.1] tracking-tight">
              Designing high-integrity software infrastructure, resilient blockchain protocols, and linguistic computation engines. 
              Built for speed. Optimized for truth.
            </p>

            <div className="flex flex-wrap items-center gap-10 pt-8">
              <Link 
                to="/live-code" 
                className="group relative px-16 py-7 bg-white text-black rounded-2xl overflow-hidden transition-all duration-700 hover:scale-105"
              >
                <div className="absolute inset-0 bg-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                <span className="relative z-10 text-[11px] font-black tracking-[0.3em] uppercase group-hover:text-white">
                  INITIALIZE_COMMAND
                </span>
              </Link>
              
              <Link 
                to="/analytics" 
                className="group flex items-center gap-6 text-[11px] font-black tracking-[0.3em] text-zinc-600 hover:text-white transition-all"
              >
                <span>SYNC_TELEMETRY</span>
                <div className="w-12 h-[1px] bg-zinc-800 group-hover:w-24 group-hover:bg-indigo-500 transition-all duration-500" />
              </Link>
            </div>
          </motion.div>

          {/* Right Side HUD */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:block lg:col-span-4 space-y-16"
          >
            <div className="p-10 border border-white/5 bg-zinc-900/10 backdrop-blur-xl rounded-[2.5rem] space-y-8 shadow-2xl">
               <p className="text-[9px] font-black text-zinc-700 uppercase tracking-widest">Active_Modules</p>
               <div className="space-y-5">
                  {[
                    { label: 'BLOCKCHAIN_AUDIT', status: 'ACTIVE', color: 'text-emerald-500' },
                    { label: 'DISTRIBUTED_SYSTEMS', status: 'ACTIVE', color: 'text-emerald-500' },
                    { label: 'LINGUISTIC_CORE', status: 'STANDBY', color: 'text-zinc-700' }
                  ].map(m => (
                    <div key={m.label} className="flex justify-between items-center border-b border-white/5 pb-4">
                       <span className="text-[10px] font-mono text-zinc-400 font-bold tracking-tighter">{m.label}</span>
                       <span className={`text-[8px] font-black tracking-widest ${m.color}`}>[{m.status}]</span>
                    </div>
                  ))}
               </div>
            </div>

            <div className="flex flex-col gap-2 pl-8 border-l border-zinc-900">
               <p className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Global_Status</p>
               <p className="text-4xl font-black text-white tracking-tighter">OPERATIONAL</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:50px_50px] pointer-events-none -z-10" />
      
      {/* Bottom Telemetry */}
      <div className="absolute bottom-10 left-6 sm:left-12 flex items-center gap-12 text-zinc-800 pointer-events-none">
        <div className="flex flex-col gap-1">
          <span className="text-[8px] font-black uppercase tracking-widest">LATENCY</span>
          <span className="text-[10px] font-mono">14ms_STABLE</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[8px] font-black uppercase tracking-widest">UPTIME</span>
          <span className="text-[10px] font-mono">99.98%</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
