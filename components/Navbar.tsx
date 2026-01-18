
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useViewMode } from './ViewContext';

const NAV_LINKS = [
  { name: 'INDEX', path: '/' },
  { name: 'CODE', path: '/live-code' },
  { name: 'BLOCKS', path: '/live-blockchain' },
  { name: 'LOGS', path: '/daily-work' },
  { name: 'INTEL', path: '/analytics' },
  { name: 'SKILLS', path: '/skills' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { mode, setMode } = useViewMode();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[999] transition-all duration-700 ${
      scrolled ? 'bg-black/95 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-[1800px] mx-auto px-6 sm:px-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-indigo-500 animate-ping opacity-30" />
              </div>
              <span className="text-[10px] font-black tracking-[0.5em] uppercase text-zinc-400 group-hover:text-white transition-all">
                ENGINE_V3
              </span>
            </Link>

            <div className="hidden xl:flex items-center gap-1 bg-zinc-900/50 p-1 rounded-sm border border-white/5">
              {['OVERVIEW', 'EXTENDED'].map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m as any)}
                  className={`px-4 py-1.5 text-[8px] font-black tracking-widest transition-all duration-500 ${
                    mode === m ? 'bg-white text-black' : 'text-zinc-600 hover:text-zinc-300'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-12">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`group relative text-[9px] font-black tracking-[0.4em] transition-all duration-300 ${
                  location.pathname === link.path ? 'text-white' : 'text-zinc-600 hover:text-zinc-300'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="nav_glow"
                    className="absolute -bottom-2 left-0 w-full h-[2px] bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]"
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[8px] font-black text-emerald-500 tracking-widest uppercase mb-0.5">Status: Nominal</span>
              <span className="text-[10px] font-mono text-zinc-700">TX_SECURE_NODE</span>
            </div>
            
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden flex flex-col gap-1.5 w-6 group"
            >
              <div className={`h-0.5 bg-white transition-all duration-500 ${isOpen ? 'rotate-45 translate-y-2 w-full' : 'w-full'}`} />
              <div className={`h-0.5 bg-white transition-all duration-500 ${isOpen ? 'opacity-0' : 'w-2/3 ml-auto'}`} />
              <div className={`h-0.5 bg-white transition-all duration-500 ${isOpen ? '-rotate-45 -translate-y-2 w-full' : 'w-full'}`} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-[1000] lg:hidden flex flex-col items-center justify-center gap-10"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-10 right-10 text-zinc-500 hover:text-white transition-colors"
            >
              <span className="text-[10px] font-black tracking-widest uppercase">Close_Interface</span>
            </button>
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-5xl font-black tracking-tighter hover:text-indigo-500 transition-all uppercase"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
