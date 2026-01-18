
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useViewMode } from '../components/ViewContext';

const LiveBlockchain: React.FC = () => {
  const { setActivityType, setIntensity } = useViewMode();
  
  useEffect(() => {
    setActivityType('blockchain');
    setIntensity(0.7);
    return () => { setActivityType('none'); setIntensity(0.2); };
  }, []);

  const wallets = [
    { name: 'Core Architect', address: '0x1A2...B3C', balance: '42.5 ETH', network: 'Mainnet' },
    { name: 'Deployer Node', address: '0x4D5...E6F', balance: '12.8 ARB', network: 'Arbitrum' }
  ];

  const interactions = [
    { hash: '0xf3...a1b', method: 'deployContract', status: 'Success', time: '12m ago' },
    { hash: '0xc1...d9e', method: 'mintIdentity', status: 'Success', time: '1h ago' },
    { hash: '0x88...f42', method: 'transferOwnership', status: 'Success', time: '4h ago' }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-20 py-10">
      <header className="space-y-4">
        <h1 className="text-5xl font-black tracking-tighter">On-Chain Activity</h1>
        <p className="text-zinc-500 text-lg">Real-time ledger synchronization and smart contract lifecycle events.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-1">
        {wallets.map((w, idx) => (
          <div key={idx} className="p-10 border border-zinc-900 bg-zinc-950/20 space-y-6">
             <p className="text-[9px] font-mono text-zinc-700 font-black uppercase tracking-widest">{w.network} / Wallet</p>
             <h3 className="text-xl font-bold">{w.name}</h3>
             <p className="font-mono text-sm text-zinc-500">{w.address}</p>
             <p className="text-3xl font-black text-white">{w.balance}</p>
          </div>
        ))}
      </div>

      <section className="space-y-10">
        <h2 className="text-xs uppercase tracking-[0.3em] font-black text-zinc-800">Recent Interactions</h2>
        <div className="border border-zinc-900 divide-y divide-zinc-900 bg-black/40 backdrop-blur-sm">
          {interactions.map((tx, idx) => (
            <div key={idx} className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:bg-zinc-900/10 transition-colors">
               <div className="space-y-1">
                  <p className="font-mono text-xs text-emerald-500 font-bold">{tx.method}()</p>
                  <p className="font-mono text-[10px] text-zinc-600">{tx.hash}</p>
               </div>
               <div className="flex items-center gap-10">
                  <span className="text-[10px] font-mono text-zinc-700">{tx.time}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 border border-emerald-500/20 px-4 py-1 rounded-full">Confirmed</span>
                  <a href="#" className="text-xs font-black text-zinc-500 hover:text-white transition-colors">Explorer ↗</a>
               </div>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-emerald-950/10 p-10 border border-emerald-500/10 rounded-sm text-center">
         <p className="text-xs text-zinc-500 leading-relaxed max-w-2xl mx-auto">
           This page maintains a live connection to RPC nodes. All contract deployments are automatically verified and indexed.
         </p>
      </div>
    </div>
  );
};

export default LiveBlockchain;
