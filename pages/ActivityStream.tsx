
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { liveActivityService } from '../services/liveActivityService';
import { LiveActivity } from '../types';
import { useViewMode } from '../components/ViewContext';

const ActivityStream: React.FC = () => {
  const [activities, setActivities] = useState<LiveActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const { setActivityType, setIntensity } = useViewMode();

  useEffect(() => {
    const fetchData = async () => {
      const data = await liveActivityService.getCombinedStream();
      setActivities(data);
      setLoading(false);
      // Drive 3D based on most recent activity intensity
      setIntensity(0.5);
    };
    fetchData();
    const interval = setInterval(fetchData, 10000); // Fast poll for stream feel
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setActivityType('none');
    return () => setActivityType('none');
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-16 py-10">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-5xl font-black tracking-tighter mb-4">Activity Pulse</h1>
          <p className="text-zinc-500 text-lg font-medium leading-relaxed">Combined real-time signal from all engineering and creative nodes.</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 px-6 py-3 rounded-sm">
           <p className="text-[9px] uppercase tracking-widest text-zinc-600 font-bold mb-1">Stream Mode</p>
           <p className="text-sm font-mono text-emerald-500 font-bold">CONNECTED_SYNCED</p>
        </div>
      </header>

      {loading ? (
        <div className="h-96 flex items-center justify-center">
          <div className="w-10 h-px bg-zinc-800 animate-pulse" />
        </div>
      ) : (
        <div className="relative border-l border-zinc-900 ml-4 space-y-0">
          {activities.map((activity, idx) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onMouseEnter={() => {
                setActivityType(activity.type);
                setIntensity(0.8);
              }}
              onMouseLeave={() => {
                setActivityType('none');
                setIntensity(0.2);
              }}
              className="relative pl-12 py-10 border-b border-zinc-900 group hover:bg-zinc-950/20 transition-all"
            >
              <div className={`absolute -left-[5px] top-12 w-2 h-2 rounded-full border border-black shadow-[0_0_8px_rgba(255,255,255,0.2)] transition-colors ${
                activity.type === 'code' ? 'bg-indigo-500' : 
                activity.type === 'writing' ? 'bg-amber-500' :
                activity.type === 'blockchain' ? 'bg-emerald-500' :
                activity.type === 'language' ? 'bg-pink-500' : 'bg-zinc-700'
              }`} />
              
              <div className="space-y-3">
                 <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] text-zinc-700 uppercase tracking-widest font-black">
                      {new Date(activity.timestamp).toLocaleTimeString()} / {activity.type}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-800">{activity.id}</span>
                 </div>
                 <h3 className="text-2xl font-black tracking-tight group-hover:text-white transition-colors">{activity.title}</h3>
                 
                 {activity.type === 'code' && (
                   <div className="bg-zinc-900/40 p-4 border border-zinc-800 rounded-sm">
                      <p className="text-xs font-mono text-zinc-500">Refactored memory management for high-DPI renders.</p>
                   </div>
                 )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityStream;
