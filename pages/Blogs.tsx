
import React, { useState } from 'react';
import { BLOG_POSTS, STORY_POSTS } from '../constants';
import { motion } from 'framer-motion';

const Blogs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Technical' | 'Narrative'>('Technical');

  const posts = activeTab === 'Technical' ? BLOG_POSTS : STORY_POSTS;

  return (
    <div className="max-w-5xl mx-auto space-y-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold tracking-tighter mb-4">The Archive</h1>
          <p className="text-zinc-500 text-lg">Rigorous technical analysis and creative digital narratives.</p>
        </div>
        <div className="flex gap-8 border-b border-zinc-900 pb-2">
          {['Technical', 'Narrative'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all ${
                activeTab === tab ? 'text-white' : 'text-zinc-700 hover:text-zinc-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="space-y-1">
        {posts.map((post, idx) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group grid grid-cols-1 md:grid-cols-6 items-center border-b border-zinc-900 py-12 hover:bg-zinc-900/10 transition-colors cursor-pointer"
          >
            <div className="col-span-1 md:block hidden">
               <span className="font-mono text-[9px] text-zinc-700">{post.date}</span>
            </div>
            <div className="col-span-4 space-y-2">
               <h2 className="text-2xl font-bold tracking-tight group-hover:text-indigo-400 transition-colors">{post.title}</h2>
               <p className="text-zinc-500 text-sm max-w-lg leading-relaxed">{post.excerpt}</p>
            </div>
            <div className="col-span-1 flex justify-end">
               <span className="text-xs font-bold text-zinc-700 group-hover:text-white transition-all">Read ↗</span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
