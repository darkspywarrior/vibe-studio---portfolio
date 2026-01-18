
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MANUAL_PROJECTS } from '../constants';
import { githubService } from '../services/githubService';

const Projects: React.FC = () => {
  const [githubRepos, setGithubRepos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    githubService.getRepos().then(repos => {
      setGithubRepos(repos);
      setIsLoading(false);
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-32">
      <header>
        <h1 className="text-5xl font-bold tracking-tighter mb-4">Engineering Archive</h1>
        <p className="text-zinc-500 text-lg">A documentation of released protocols and experimental systems.</p>
      </header>

      <section className="space-y-16">
        <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-zinc-700">01 / Flagship Systems</h2>
        <div className="grid grid-cols-1 gap-24">
          {MANUAL_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className="relative aspect-video overflow-hidden bg-zinc-900 border border-zinc-800">
                 <img src={`https://picsum.photos/seed/${project.id}/1200/800`} alt={project.name} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all group-hover:scale-105 duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
              </div>
              <div className="space-y-6">
                <div className="flex gap-4">
                  {project.techStack.map(tag => (
                    <span key={tag} className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                      [{tag}]
                    </span>
                  ))}
                </div>
                <h3 className="text-4xl font-bold tracking-tighter">{project.name}</h3>
                <p className="text-zinc-400 leading-relaxed">{project.description}</p>
                <div className="flex gap-10 pt-4">
                  {project.liveUrl && <a href={project.liveUrl} className="text-xs font-bold uppercase tracking-widest border-b border-white pb-1 hover:text-indigo-400 hover:border-indigo-400 transition-all">Interface ↗</a>}
                  {project.githubUrl && <a href={project.githubUrl} className="text-xs font-bold uppercase tracking-widest border-b border-zinc-500 pb-1 text-zinc-500 hover:text-white hover:border-white transition-all">Repository ↗</a>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="space-y-12">
        <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-zinc-700">02 / Open Source Contributions</h2>
        {isLoading ? (
          <div className="h-64 flex items-center justify-center">
             <div className="w-10 h-[1px] bg-zinc-800 animate-pulse" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {githubRepos.map((repo) => (
              <a 
                key={repo.id} 
                href={repo.html_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group p-8 bg-transparent border border-zinc-900 hover:border-zinc-700 transition-all flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                   <h3 className="font-mono text-white text-xs font-bold truncate pr-4">{repo.name}</h3>
                   <span className="text-[9px] text-zinc-600 font-mono">STARS: {repo.stargazers_count}</span>
                </div>
                <p className="text-zinc-500 text-xs mb-10 flex-grow leading-relaxed font-medium">{repo.description || "Experimental engineering draft."}</p>
                <div className="flex items-center justify-between text-[9px] font-mono tracking-widest text-zinc-600 uppercase">
                  <span>{repo.language || 'UNSPECIFIED'}</span>
                  <span>{new Date(repo.updated_at).getFullYear()}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Projects;
