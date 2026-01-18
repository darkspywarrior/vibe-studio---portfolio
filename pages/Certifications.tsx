
import React from 'react';
import { CERTIFICATIONS } from '../constants';
import { motion } from 'framer-motion';

const Certifications: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-20">
      <header>
        <h1 className="text-5xl font-bold tracking-tighter mb-4">Credentials</h1>
        <p className="text-zinc-500 text-lg">Verified educational and professional benchmarks.</p>
      </header>

      <div className="space-y-px bg-zinc-900 border border-zinc-900">
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.id} className="bg-black p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-1">
               <p className="text-[10px] font-mono text-zinc-600 tracking-widest uppercase">{cert.issuer}</p>
               <h3 className="text-xl font-bold tracking-tight">{cert.title}</h3>
            </div>
            <div className="flex items-center gap-10">
               <span className="font-mono text-xs text-zinc-600">{cert.date}</span>
               {cert.url && <a href={cert.url} className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 hover:text-white transition-colors border-b border-zinc-800 pb-1">Verify Link</a>}
            </div>
          </div>
        ))}
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 pt-20">
         <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-bold text-zinc-700">Ongoing Education</h3>
            <ul className="space-y-3 text-sm text-zinc-500 font-medium">
               <li className="flex gap-3"><span>01</span> Zero Knowledge Proof Implementation (Self-Study)</li>
               <li className="flex gap-3"><span>02</span> Advanced Distributed Systems - MIT OpenCourseWare</li>
               <li className="flex gap-3"><span>03</span> Creative Narrative Design - Barcelona Writing Lab</li>
            </ul>
         </div>
         <div className="p-8 border border-zinc-900 rounded-sm">
            <p className="text-xs italic text-zinc-600 leading-relaxed">
              "Continuous learning is the baseline requirement for maintaining high-integrity systems. I dedicate 10 hours weekly to pure research and benchmark testing of emerging protocols."
            </p>
         </div>
      </section>
    </div>
  );
};

export default Certifications;
