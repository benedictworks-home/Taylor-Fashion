import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { X, RotateCcw, BoxSelect, Maximize2, Move, Sparkles } from 'lucide-react';

interface ThreeSixtyViewerProps {
  imageUrl: string;
  title: string;
  onClose: () => void;
}

const ThreeSixtyViewer: React.FC<ThreeSixtyViewerProps> = ({ imageUrl, title, onClose }) => {
  const [isRotating, setIsRotating] = useState(false);
  const [zoom, setZoom] = useState(1);
  const x = useMotionValue(0);
  const rotateY = useTransform(x, [-200, 200], [-180, 180]);
  const rotateX = useTransform(x, [-200, 200], [10, -10]);
  const glareX = useTransform(x, [-200, 200], [0, 100]);

  const handleDrag = (_: any, info: any) => {
    x.set(info.offset.x);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#050B18]/98 backdrop-blur-3xl z-[200] flex items-center justify-center p-6"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C5A059]/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="absolute top-10 left-10 w-40 h-40 border-t border-l border-[#C5A059]/20" />
        <div className="absolute bottom-10 right-10 w-40 h-40 border-b border-r border-[#C5A059]/20" />
      </div>

      <div className="relative w-full max-w-6xl h-[85vh] flex flex-col items-center justify-center animate-in fade-in zoom-in duration-700">
        <div className="flex justify-between items-center w-full mb-12 border-b border-white/10 pb-8 relative">
           <div className="text-left space-y-2">
             <div className="flex items-center gap-3">
               <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059]">Technical Design Projection</span>
               <div className="flex gap-1">
                 <div className="w-1 h-1 bg-[#C5A059]" />
                 <div className="w-1 h-1 bg-[#C5A059]/50" />
                 <div className="w-1 h-1 bg-[#C5A059]/20" />
               </div>
             </div>
             <h3 className="text-5xl font-serif italic text-white font-bold tracking-tight">{title}</h3>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="flex bg-white/5 border border-white/10 p-1 rounded-sm">
                 {[1, 1.5, 2].map(z => (
                   <button 
                     key={z} 
                     onClick={() => setZoom(z)}
                     className={`px-4 py-1.5 text-[9px] uppercase font-bold tracking-widest transition-all ${zoom === z ? 'bg-[#C5A059] text-[#050B18]' : 'text-white/40 hover:text-white'}`}
                   >
                     {z}x
                   </button>
                 ))}
              </div>
              <button 
                onClick={onClose} 
                className="flex items-center gap-3 px-6 py-4 border border-[#C5A059]/30 text-[#C5A059] hover:bg-[#C5A059] hover:text-[#050B18] transition-all rounded-sm group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] relative z-10">Exit Viewer</span>
                <X size={20} className="relative z-10 group-hover:rotate-90 transition-transform duration-500" />
              </button>
           </div>
        </div>

        <div className="relative flex-1 w-full flex items-center justify-center perspective-[2000px] cursor-grab active:cursor-grabbing">
           <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
              <div className="w-[700px] h-[700px] border border-white/10 rounded-full animate-[spin_30s_linear_infinite]" />
              <div className="absolute w-[500px] h-[500px] border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute w-[300px] h-[300px] border-t border-[#C5A059]/20 rounded-full animate-[spin_5s_linear_infinite]" />
           </div>

           <motion.div
             drag="x"
             dragConstraints={{ left: 0, right: 0 }}
             animate={{ scale: zoom }}
             transition={{ type: 'spring', damping: 20, stiffness: 100 }}
             style={{ x, rotateY, rotateX }}
             onDragStart={() => setIsRotating(true)}
             onDragEnd={() => setIsRotating(false)}
             className="relative w-full max-w-lg aspect-[3/4] z-10 group"
           >
              <div className="absolute inset-0 bg-gradient-to-t from-[#C5A059]/20 to-transparent blur-3xl opacity-50" />
              
              <div className="relative w-full h-full rounded-sm overflow-hidden border border-white/20 shadow-[0_50px_100px_rgba(0,0,0,0.8)] ring-1 ring-[#C5A059]/30">
                <img 
                  src={imageUrl} 
                  className="w-full h-full object-cover pointer-events-none" 
                  alt="3D View"
                  referrerPolicy="no-referrer"
                />
                
                {/* Glare effect */}
                <motion.div 
                  style={{ x: glareX, opacity: 0.2 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent w-[200%] -skew-x-12 -translate-x-[50%] pointer-events-none"
                />

                {/* Scanlines / Technical overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#C5A059]/5 to-transparent bg-[length:100%_4px] animate-[pulse_3s_infinite] pointer-events-none opacity-20" />
                
                {/* Viewfinder corners */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/40" />
                <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/40" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/40" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/40" />
              </div>
           </motion.div>

           <div className="absolute bottom-0 left-0 right-0 py-8 flex justify-between items-center text-white/20 uppercase font-bold tracking-[0.4em] text-[8px]">
              <div className="flex items-center gap-12">
                <div className="flex items-center gap-3">
                   <Move size={12} className="animate-pulse" /> Swipe to Orbit
                </div>
                <div className="flex items-center gap-3">
                   <Maximize2 size={12} /> Focal Point Expansion
                </div>
              </div>
              <div className="flex items-center gap-6">
                 <span className="text-[#C5A059]">Status:</span>
                 <span className="text-white">Spectral Integrity Verified</span>
                 <div className="w-20 h-1 bg-white/5 overflow-hidden">
                    <motion.div 
                      animate={{ x: [-80, 80] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="w-10 h-full bg-[#C5A059]"
                    />
                 </div>
              </div>
           </div>
        </div>

        <div className="w-full mt-12 grid grid-cols-3 gap-12">
           {[
             { label: 'Geometric Symmetry', text: 'Structural integrity maintained across 1,024 inspection points within the technical matrix.', icon: <BoxSelect size={16} /> },
             { label: 'Textile Interaction', text: 'Technical weave simulation reacting to virtual light sources in real-time.', icon: <Sparkles size={16} /> },
             { label: 'Artisan Review', text: 'Validated by the Guild collective for cultural and technical authenticity.', icon: <RotateCcw size={16} /> }
           ].map((stat, i) => (
             <div key={i} className="group p-8 bg-white/[0.02] border border-white/5 rounded-sm hover:border-[#C5A059]/30 transition-all">
                <div className="flex items-center gap-3 mb-4">
                   <div className="text-[#C5A059] opacity-40 group-hover:opacity-100 transition-opacity">{stat.icon}</div>
                   <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">{stat.label}</span>
                </div>
                <p className="text-base md:text-lg text-white/60 font-light italic leading-relaxed group-hover:text-white transition-colors">{stat.text}</p>
             </div>
           ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ThreeSixtyViewer;
