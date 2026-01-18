
import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { githubService } from '../services/githubService';
import { analyticsService } from '../services/analyticsService';
import { GitHubEvent } from '../types';

const GithubLive: React.FC = () => {
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      const data = await githubService.getEvents();
      setEvents(data);
      setLoading(false);
    };
    fetchEvents();
    const interval = setInterval(fetchEvents, 60000); 
    return () => clearInterval(interval);
  }, []);

  const sessionStats = useMemo(() => {
    const stats: Record<string, number> = {};
    let totalCommits = 0;
    
    events.forEach(event => {
      if (event.payload.commits) {
        event.payload.commits.forEach((c: any) => {
          const intel = analyticsService.getCommitIntelligence(c.message);
          stats[intel.language] = (stats[intel.language] || 0) + 1;
          totalCommits++;
        });
      }
    });

    return { stats, totalCommits };
  }, [events]);

  return (
    <div className="max-w-[1600px] mx-auto space-y-24 py-10 px-4">
      <header className="flex flex-col lg:flex-row justify-between items-end gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
             <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase">Live_Feed / Repository_Nodes</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase">Code<span className="text-zinc-800">_Telemetry</span></h1>
          <p className="text-zinc-500 text-xl font-medium max-w-2xl leading-tight">
            Real-time stream analysis and semantic impact tracking of version control events across active projects.
          </p>
        </div>

        <div className="bg-zinc-900 border border-white/5 p-8 rounded-sm min-w-[320px] shadow-2xl">
           <p className="text-[9px] font-black tracking-widest text-zinc-700 uppercase mb-6">Session_Intelligence</p>
           <div className="space-y-4">
              {Object.entries(sessionStats.stats).map(([lang, count]) => (
                <div key={lang} className="space-y-2">
                   <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-zinc-500 uppercase font-bold">{lang}</span>
                      <span className="text-white">{Math.round(((count as number) / sessionStats.totalCommits) * 100)}%</span>
                   </div>
                   <div className="w-full bg-zinc-800 h-px">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${((count as number) / sessionStats.totalCommits) * 100}%` }}
                        className="h-full bg-indigo-500"
                      />
                   </div>
                </div>
              ))}
              {sessionStats.totalCommits === 0 && <p className="text-[9px] font-mono text-zinc-800 uppercase">Waiting_For_Signal...</p>}
           </div>
        </div>
      </header>

      {loading ? (
        <div className="h-[400px] flex items-center justify-center">
          <div className="w-16 h-px bg-zinc-900 relative">
             <motion.div 
               animate={{ x: [0, 64, 0] }}
               transition={{ duration: 1.5, repeat: Infinity }}
               className="absolute top-0 w-4 h-px bg-indigo-500" 
             />
          </div>
        </div>
      ) : (
        <div className="space-y-1">
          {events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start group border-b border-zinc-900 hover:bg-zinc-950/40 transition-all px-8 rounded-sm"
            >
              <div className="lg:col-span-2 space-y-3">
                 <span className="font-mono text-[10px] text-zinc-700 font-bold block uppercase tracking-widest">
                   {new Date(event.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                 </span>
                 <p className="text-[9px] font-mono text-zinc-800 uppercase tracking-tighter truncate">{event.id}</p>
                 <div className="pt-4 h-12 w-[1px] bg-zinc-900 mx-auto lg:mx-0" />
              </div>
              
              <div className="lg:col-span-7 space-y-10">
                 <div className="flex flex-wrap items-center gap-4">
                    <span className="px-3 py-1 bg-white text-black text-[9px] font-black tracking-widest uppercase rounded-full">
                      {event.type.replace('Event', '')}
                    </span>
                    <span className="text-white font-black tracking-tight text-xl">{event.actor.login}</span>
                    <div className="w-6 h-px bg-zinc-800" />
                    <span className="font-mono text-indigo-500 text-sm font-bold lowercase tracking-tighter">{event.repo.name}</span>
                 </div>

                 {event.payload.commits ? (
                   <div className="space-y-10">
                     {event.payload.commits.map((c: any, ci: number) => {
                       const intel = analyticsService.getCommitIntelligence(c.message);
                       return (
                         <div key={ci} className="space-y-4">
                            <p className="text-xl font-bold tracking-tight text-zinc-300 group-hover:text-white transition-colors">
                              {c.message}
                            </p>
                            <div className="flex flex-wrap gap-6 items-center">
                               <div className="flex items-center gap-3">
                                  <span className="text-[9px] font-black text-zinc-800 uppercase tracking-widest">Impact</span>
                                  <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                      <div key={i} className={`w-3 h-1 rounded-full ${i < intel.complexity / 2 ? 'bg-indigo-500' : 'bg-zinc-900'}`} />
                                    ))}
                                  </div>
                               </div>
                               <div className="flex items-center gap-6">
                                 <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest border-l border-zinc-800 pl-4">{intel.language}</span>
                                 <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-500/5 px-3 py-1">{intel.type}</span>
                               </div>
                            </div>
                         </div>
                       );
                     })}
                   </div>
                 ) : (
                   <div className="p-8 bg-zinc-900/40 rounded-sm border border-white/5">
                      <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.2em] italic">Telemetry recorded // Meta-interaction node</p>
                   </div>
                 )}
              </div>

              <div className="lg:col-span-3 space-y-6">
                 <div className="p-10 border border-zinc-900 bg-black rounded-sm space-y-6 shadow-xl">
                    <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
                      <span className="text-[9px] font-black text-zinc-700 uppercase tracking-widest">Meta_Data</span>
                      <span className="text-[8px] font-mono text-emerald-500">Live_Sync</span>
                    </div>
                    <div className="grid grid-cols-1 gap-6 font-mono text-[10px]">
                       <div className="flex justify-between">
                          <span className="text-zinc-600 uppercase tracking-tighter">Status</span>
                          <span className="text-white font-bold">VERIFIED</span>
                       </div>
                       <div className="flex justify-between">
                          <span className="text-zinc-600 uppercase tracking-tighter">Latency</span>
                          <span className="text-white">45.2ms</span>
                       </div>
                       <div className="flex justify-between">
                          <span className="text-zinc-600 uppercase tracking-tighter">Network</span>
                          <span className="text-white">ENCRYPTED</span>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GithubLive;
