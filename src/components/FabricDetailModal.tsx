import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Microscope, History, Zap, Sparkles, Orbit } from 'lucide-react';

interface FabricDetailModalProps {
  fabric: {
    id: string;
    name: string;
    image: string;
    category: string;
    origin: string;
    price: number;
  };
  onClose: () => void;
}

const FabricDetailModal: React.FC<FabricDetailModalProps> = ({ fabric, onClose }) => {
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      // Removed AI analysis, replaced with static profile
      const result = {
        technicalProfile: {
          weaveDensity: 'High Fidelity Prime',
          lightReflectivity: 'Level 4 Lustre',
          tensileStrength: 'Master Grade',
          dnaMatch: 99.8
        },
        artisanInsights: {
          historicalContext: 'This textile represents a legacy of artisanal excellence, sourced from regions renowned for their mastery of natural fibers and traditional weaving techniques.',
          stylistNote: 'Recommended for structural yet fluid silhouettes that highlight the natural drape and sophisticated texture of the weave.',
          recommendedSilhouettes: ['Grand Agbada', 'Architectural Kaftan', 'Structural Tunic']
        }
      };
      setAnalysis(result);
      setLoading(false);
    };
    fetchAnalysis();
  }, [fabric]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 overflow-hidden"
    >
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#050B18]/95 backdrop-blur-2xl"
      />

       {/* Modal Container */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-6xl h-full max-h-[90vh] bg-[#0A1428] rounded-sm border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col md:flex-row"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 z-50 flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-[#C5A059] text-white hover:text-[#050B18] border border-white/10 hover:border-[#C5A059] rounded-sm transition-all group"
        >
          <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Exit</span>
          <X size={18} className="group-hover:rotate-90 transition-transform duration-500" />
        </button>

        {/* Left Side: Visuals */}
        <div className="w-full md:w-1/2 h-64 md:h-full relative overflow-hidden group">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={fabric.image} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            alt={fabric.name}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1428] via-transparent to-transparent opacity-60 md:hidden" />
          
          <div className="absolute top-8 left-8 space-y-2">
            <span className="inline-block bg-[#C5A059] text-[#050B18] px-4 py-1.5 text-[8px] uppercase font-bold tracking-[0.3em] rounded-sm">
              Authentic {fabric.origin}
            </span>
            <h2 className="text-4xl font-serif italic font-bold text-white tracking-tighter drop-shadow-2xl">
              {fabric.name}
            </h2>
          </div>

          {/* Technical scanning lines animation */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <motion.div 
              animate={{ translateY: ["0%", "100%", "0%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-full h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent shadow-[0_0_15px_#C5A059]"
            />
          </div>
        </div>

        {/* Right Side: Analysis */}
        <div className="w-full md:w-1/2 h-full flex flex-col overflow-y-auto scrollbar-hide p-12 md:p-16 space-y-12 bg-[#0A1428]">
          <div className="flex items-center gap-4 border-b border-white/5 pb-8">
            <div className="w-12 h-12 bg-[#C5A059]/10 border border-[#C5A059]/20 rounded-full flex items-center justify-center text-[#C5A059]">
              <Microscope size={24} />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059]">Fabric Specification Audit</span>
              <h3 className="text-xl font-serif text-white/60 italic">Artisan Profile</h3>
            </div>
            {loading && (
              <div className="ml-auto flex items-center gap-2">
                <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-ping" />
                <span className="text-[8px] uppercase tracking-widest text-white/30">Reviewing Technical Specs...</span>
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-12 pt-4"
              >
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="space-y-4">
                    <div className="h-2 w-32 bg-white/5 rounded-full animate-pulse" />
                    <div className="h-24 w-full bg-white/5 rounded-sm animate-pulse" />
                  </div>
                ))}
              </motion.div>
            ) : analysis && (
              <motion.div 
                key="content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-12"
              >
                {/* Technical Profile Grid */}
                <div className="grid grid-cols-2 gap-8">
                  {[
                    { label: "Weave Density", value: analysis.technicalProfile.weaveDensity, icon: <Sparkles size={14} /> },
                    { label: "Reflectivity", value: analysis.technicalProfile.lightReflectivity, icon: <Zap size={14} /> },
                    { label: "Strength", value: analysis.technicalProfile.tensileStrength, icon: <ShieldCheck size={14} /> },
                    { label: "DNA Integrity", value: `${analysis.technicalProfile.dnaMatch}%`, icon: <Orbit size={14} /> }
                  ].map((stat, i) => (
                    <div key={i} className="space-y-2 border-l border-white/5 pl-4 hover:border-[#C5A059]/50 transition-colors">
                      <div className="flex items-center gap-2 text-[8px] uppercase font-bold tracking-widest text-white/30">
                        {stat.icon}
                        {stat.label}
                      </div>
                      <div className="text-sm font-mono text-[#C5A059] font-bold tracking-widest">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Narrative Insights */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <History size={16} className="text-[#C5A059]/60" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/60">Historical Context</span>
                  </div>
                  <p className="text-white/60 font-light leading-relaxed italic text-base md:text-lg">
                    {analysis.artisanInsights.historicalContext}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-[#C5A059]/60" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/60">Artisan Stylist Note</span>
                  </div>
                  <p className="text-white/60 font-light leading-relaxed italic text-base md:text-lg">
                    {analysis.artisanInsights.stylistNote}
                  </p>
                </div>

                {/* Recommended Silhouettes */}
                <div className="space-y-6 pt-4">
                   <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/20">Optimal Silhouette Options</span>
                   <div className="flex flex-wrap gap-3">
                      {analysis.artisanInsights.recommendedSilhouettes.map((s, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 px-6 py-2 rounded-full text-[10px] italic font-medium text-white/60 hover:bg-[#C5A059]/10 hover:border-[#C5A059]/40 transition-all cursor-default">
                          {s}
                        </div>
                      ))}
                   </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex justify-between items-center">
                   <div className="space-y-1">
                      <span className="text-[9px] uppercase font-bold tracking-widest text-white/10">Reserve Inventory</span>
                      <div className="text-2xl font-serif italic text-white">₦{fabric.price.toLocaleString()}</div>
                   </div>
                   <button className="bg-[#C5A059] text-[#050B18] px-12 py-4 text-[10px] uppercase font-bold tracking-[0.4em] rounded-sm hover:scale-105 active:scale-95 transition-all shadow-[0_10px_30px_rgba(197,160,89,0.3)]">
                      Create Commission
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FabricDetailModal;
