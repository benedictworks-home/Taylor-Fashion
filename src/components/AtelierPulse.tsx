import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const AtelierPulse: React.FC = () => {
  const [activeArtisans, setActiveArtisans] = useState(12);
  const [activeSyntheses, setActiveSyntheses] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveArtisans(prev => Math.max(8, Math.min(24, prev + (Math.random() > 0.5 ? 1 : -1))));
      setActiveSyntheses(prev => Math.max(2, Math.min(10, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-12 right-12 z-50 flex flex-col gap-4 items-end pointer-events-none md:pointer-events-auto">
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-[#050B18]/60 backdrop-blur-xl border border-[#C5A059]/20 p-4 rounded-sm flex items-center gap-6"
      >
        <div className="flex flex-col">
          <span className="text-[7px] uppercase font-bold tracking-[0.4em] text-[#C5A059]/60">Artisans Active</span>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse shadow-[0_0_8px_#C5A059]" />
            <span className="text-xl font-mono font-bold text-white tracking-widest">{activeArtisans.toString().padStart(2, '0')}</span>
          </div>
        </div>
        
        <div className="w-[1px] h-8 bg-white/10" />
        
        <div className="flex flex-col">
          <span className="text-[7px] uppercase font-bold tracking-[0.4em] text-white/40">Design Layers</span>
          <div className="flex items-center gap-2">
            <span className="text-xl font-mono font-bold text-white/60 tracking-widest">{activeSyntheses.toString().padStart(2, '0')}</span>
            <div className="flex gap-0.5">
              {[...Array(4)].map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [4, 12, 4] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  className="w-0.5 bg-[#C5A059]/40"
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="flex items-center gap-3 pr-2">
        <span className="text-[8px] uppercase font-bold tracking-[0.5em] text-[#C5A059]/40">Maison Network Signal</span>
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-1 h-3 bg-[#C5A059] rounded-full opacity-60" />
          ))}
          <div className="w-1 h-3 bg-white/10 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default AtelierPulse;
