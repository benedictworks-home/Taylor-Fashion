import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Activity, Shield, Cpu, Zap, Globe, Github, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const [latency, setLatency] = useState(24);
  const [nodes, setNodes] = useState(142);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => Math.max(18, Math.min(32, prev + (Math.random() - 0.5) * 4)));
      setNodes(prev => Math.max(140, Math.min(145, prev + (Math.random() > 0.8 ? 1 : Math.random() < 0.2 ? -1 : 0))));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-[#050B18] border-t border-white/5 py-24 pb-12 overflow-hidden">
      {/* Structural Accents */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-white/5 via-transparent to-transparent" />
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-white/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-20 mb-24">
          <div className="lg:col-span-2 space-y-10 text-left">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 border border-[#C5A059] flex items-center justify-center font-serif italic text-xl font-bold text-[#C5A059]">M</div>
              <span className="text-2xl font-serif font-bold tracking-tighter text-white">MAISON ATELIER.</span>
            </div>
            <p className="text-white/40 font-light leading-relaxed max-w-md italic text-lg">
              A decentralized collective of master artisans and bespoke design systems. Orchestrating the future of bespoke identity through technical craftsmanship.
            </p>
            <div className="flex gap-6">
              {[Instagram, Twitter, Github].map((Icon, i) => (
                <motion.a 
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: "#C5A059" }}
                  className="text-white/20 transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-8 text-left">
             <span className="text-[10px] uppercase font-bold tracking-[0.5em] text-[#C5A059]">Network Access</span>
             <ul className="space-y-4">
               {[
                 { label: 'Artisan Guild', path: '/artisans' },
                 { label: 'Fabric Bazaar', path: '/marketplace' },
                 { label: 'Design Lab', path: '/design-lab' }
               ].map(item => (
                 <li key={item.label}>
                   <Link to={item.path} className="text-[11px] uppercase tracking-widest font-bold text-white/40 hover:text-[#C5A059] transition-all hover:translate-x-1 inline-block">{item.label}</Link>
                 </li>
               ))}
             </ul>
          </div>

          <div className="space-y-8 text-left">
             <span className="text-[10px] uppercase font-bold tracking-[0.5em] text-[#C5A059]">System Protocols</span>
             <ul className="space-y-4">
               {[
                 { label: 'Master Ledger', path: '/ledger' },
                 { label: 'Artisan Terms', path: '#' },
                 { label: 'Privacy Protocol', path: '#' }
               ].map(item => (
                 <li key={item.label}>
                   <Link to={item.path} className="text-[11px] uppercase tracking-widest font-bold text-white/40 hover:text-[#C5A059] transition-all hover:translate-x-1 inline-block">{item.label}</Link>
                 </li>
               ))}
             </ul>
          </div>
        </div>

        {/* System Health Monitor */}
        <div className="bg-[#0A1428] border border-white/5 p-8 rounded-sm mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-2">
               <div className="flex items-center gap-2 text-white/20">
                  <Activity size={12} />
                  <span className="text-[8px] uppercase font-bold tracking-widest">Network Latency</span>
               </div>
               <div className="flex items-baseline gap-2">
                  <span className="text-xl font-mono text-[#C5A059]">{latency.toFixed(1)}ms</span>
                  <div className="flex gap-0.5 h-3 items-end">
                     {[...Array(5)].map((_, i) => (
                       <motion.div 
                        key={i}
                        animate={{ height: ['20%', '80%', '40%'] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                        className="w-[2px] bg-[#C5A059]/40" 
                       />
                     ))}
                  </div>
               </div>
            </div>

            <div className="space-y-2">
               <div className="flex items-center gap-2 text-white/20">
                  <Shield size={12} />
                  <span className="text-[8px] uppercase font-bold tracking-widest">ledger Security</span>
               </div>
               <div className="flex items-baseline gap-2">
                  <span className="text-xl font-mono text-blue-400">99.9%</span>
                  <span className="text-[8px] uppercase font-bold text-blue-400/40">Verified</span>
               </div>
            </div>

            <div className="space-y-2">
               <div className="flex items-center gap-2 text-white/20">
                  <Cpu size={12} />
                  <span className="text-[8px] uppercase font-bold tracking-widest">System Load</span>
               </div>
               <div className="flex items-baseline gap-2">
                  <span className="text-xl font-mono text-white/60">{(Math.random() * 10 + 42).toFixed(1)}%</span>
                  <span className="text-[8px] uppercase font-bold text-white/10">Optimization: Active</span>
               </div>
            </div>

            <div className="space-y-2">
               <div className="flex items-center gap-2 text-white/20">
                  <Globe size={12} />
                  <span className="text-[8px] uppercase font-bold tracking-widest">Active Nodes</span>
               </div>
               <div className="flex items-baseline gap-2">
                  <span className="text-xl font-mono text-white/80">{nodes}</span>
                  <span className="text-[10px] text-green-500 animate-pulse">●</span>
               </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12">
          <p className="text-[9px] uppercase font-bold tracking-[0.4em] text-white/10 italic">
            © 2026 MAISON ATELIER COLLECTIVE. All Rights Reserved.
          </p>
          <div className="flex items-center gap-8">
            <span className="text-[9px] uppercase font-bold tracking-widest text-[#C5A059] flex items-center gap-2">
               <Zap size={10} /> Powered by Antigravity Design System
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-[#C5A059]/5 to-transparent pointer-events-none" />
    </footer>
  );
};

export default Footer;
