
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-24">
      <header>
        <h1 className="text-5xl font-bold tracking-tighter mb-4">Initiate Interface</h1>
        <p className="text-zinc-500 text-lg">Open for consulting, auditing, and specialized linguistic systems.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div className="space-y-16">
          <div className="space-y-4">
             <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-zinc-700">Location</h3>
             <p className="text-xl font-medium">Distributed / Remote. <br/> Currently based in Madrid, ES.</p>
          </div>
          
          <div className="space-y-8">
             <div className="flex justify-between items-center border-b border-zinc-900 pb-6">
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">Primary Channel</span>
                <span className="text-sm font-medium hover:text-indigo-400 transition-colors cursor-pointer">engineer@proton.me</span>
             </div>
             <div className="flex justify-between items-center border-b border-zinc-900 pb-6">
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">Network</span>
                <span className="text-sm font-medium hover:text-indigo-400 transition-colors cursor-pointer">linkedin/in/architect</span>
             </div>
             <div className="flex justify-between items-center border-b border-zinc-900 pb-6">
                <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">Encrypted</span>
                <span className="text-sm font-medium hover:text-indigo-400 transition-colors cursor-pointer">@systems_node (Signal)</span>
             </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-zinc-900/20 border border-zinc-900 p-12 rounded-sm"
        >
          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-zinc-600">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-zinc-800 py-2 outline-none focus:border-white transition-colors text-sm" placeholder="Identification" />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-zinc-600">Email Reference</label>
                <input type="email" className="w-full bg-transparent border-b border-zinc-800 py-2 outline-none focus:border-white transition-colors text-sm" placeholder="address@domain.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-bold uppercase tracking-widest text-zinc-600">Project Intent</label>
              <select className="w-full bg-transparent border-b border-zinc-800 py-2 outline-none focus:border-white transition-colors text-sm appearance-none">
                <option className="bg-black">Systems Consulting</option>
                <option className="bg-black">Blockchain Audit</option>
                <option className="bg-black">Linguistic Transcription</option>
                <option className="bg-black">General Inquiry</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] font-bold uppercase tracking-widest text-zinc-600">Briefing</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-zinc-800 py-2 outline-none focus:border-white transition-colors text-sm resize-none" placeholder="Description of requirements..." />
            </div>
            <button className="text-[10px] uppercase tracking-[0.4em] font-bold border border-white px-8 py-4 hover:bg-white hover:text-black transition-all">
              Transmit Data
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
