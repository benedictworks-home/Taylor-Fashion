import React, { useState, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { designService } from '../services/db';
import { useNotifications } from './NotificationContext';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, CheckCircle2, ChevronRight, Gavel, Orbit, Maximize2, Palette } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import ThreeSixtyViewer from './ThreeSixtyViewer';
import MagneticEffect from './MagneticEffect';

const DesignLab: React.FC = () => {
  const { user, profile } = useAuth();
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusStep, setStatusStep] = useState<string>('');
  const [suggestedDesigns, setSuggestedDesigns] = useState<string[]>([]);
  const [selectedDesign, setSelectedDesign] = useState<string | null>(null);
  const [viewing360, setViewing360] = useState<{url: string, title: string} | null>(null);
  const [technicalSpecs, setTechnicalSpecs] = useState<any>(null);
  const [fabricAnalysis, setFabricAnalysis] = useState<{category: string, origin: string} | null>(null);
  const { showNotification } = useNotifications();
  const navigate = useNavigate();

  // Curated design options (Manual selection)
  const ATELIER_DESIGNS = useMemo(() => [
    "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2600&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=2600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=2600&auto=format&fit=crop",
  ], []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileUrl("https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2600&auto=format&fit=crop");
  };

  const PROCESSING_STAGES = [
    'Analyzing Textile Weave',
    'Mapping Silhouette Profiles',
    'Calculating Material Drape',
    'Finalizing Atelier Selection'
  ];

  const processCollection = async () => {
    setIsProcessing(true);
    
    for (const stage of PROCESSING_STAGES) {
      setStatusStep(stage);
      await new Promise(r => setTimeout(r, 600));
    }
    
    setSuggestedDesigns(ATELIER_DESIGNS);
    setTechnicalSpecs({
      drape: 'Natural High-Flex',
      weight: 'Medium-Weight Prime',
      complexity: 'Masterful Craft',
      estimatedHours: 45
    });
    setFabricAnalysis({
      category: 'Premium Silk Blend',
      origin: 'Regional Artisans'
    });
    showNotification('Collection curated successfully.', 'success');
    setIsProcessing(false);
    setStatusStep('');
  };

  const handleSubmit = async () => {
    if (!user || !profile || !fileUrl || !selectedDesign) return;

    try {
      showNotification('Broadcasting to Artisan Collective...', 'info');
      await designService.createRequest({
        customerId: user.uid,
        fabricImageUrl: fileUrl,
        fabricCategory: fabricAnalysis?.category,
        fabricOrigin: fabricAnalysis?.origin,
        description,
        status: 'bidding',
        suggestedDesigns: suggestedDesigns,
        selectedDesignUrl: selectedDesign,
        technicalSpecs,
        city: profile.city,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      showNotification('Brief registered in the Master Ledger.', 'success');
      navigate('/dashboard');
    } catch (err) {
      showNotification('Communication failure.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 space-y-16">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="text-center space-y-6"
      >
        <span className="text-[10px] uppercase tracking-[0.6em] font-medium text-[#C5A059]">Bespoke Atelier</span>
        <h1 className="text-6xl font-serif font-bold text-white tracking-tighter">The <span className="text-[#C5A059] italic">Lab.</span></h1>
        <div className="flex justify-center items-center gap-6">
           <p className="text-white/40 uppercase tracking-[0.2em] text-[10px]">Architecting bespoke identities.</p>
           <div className="w-[1px] h-4 bg-white/10" />
           <p className="text-[#C5A059] uppercase tracking-[0.2em] text-[10px] font-bold">Artisan Verified</p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left: Input */}
        <motion.section 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-4 space-y-8"
        >
          <div className="bg-[#0A1428] p-8 rounded-sm border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Upload size={60} />
            </div>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8 flex items-center gap-3 text-[#C5A059]">
              <span className="w-5 h-5 rounded-full bg-[#C5A059]/10 flex items-center justify-center text-[8px]">01</span> Upload Fabric
            </h2>
            
            <div className="relative aspect-square bg-[#050B18]/50 border border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer group hover:border-[#C5A059]/50 transition-all rounded-sm overflow-hidden">
               {fileUrl ? (
                 <img src={fileUrl} className="w-full h-full object-cover" alt="Fabric" referrerPolicy="no-referrer" />
               ) : (
                 <>
                   <div className="p-4 bg-white/5 rounded-full mb-4 ring-1 ring-white/10">
                     <Upload size={24} className="text-[#C5A059]" />
                   </div>
                   <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/30 text-center px-4">Initialize Technical Scan</p>
                   <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileUpload} />
                 </>
               )}
            </div>
          </div>

          <div className="bg-[#0A1428] p-8 rounded-sm border border-white/5">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8 flex items-center gap-3 text-[#C5A059]">
               <span className="w-5 h-5 rounded-full bg-[#C5A059]/10 flex items-center justify-center text-[8px]">02</span> Vision Brief
            </h2>
            <textarea 
              placeholder="Define desired silhouette..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#050B18]/50 border border-white/10 p-5 text-[11px] focus:outline-none focus:border-[#C5A059]/40 rounded-sm min-h-[140px] text-white/80 italic font-light scrollbar-hide"
            />
          </div>

          <div className="bg-[#0A1428]/40 p-6 rounded-sm border border-white/5 space-y-4">
             <div className="flex justify-between items-center text-[8px] uppercase tracking-widest text-[#C5A059]/60 font-bold border-b border-white/5 pb-2">
                <span>Technical Parameters</span>
                <span className="animate-pulse">Active</span>
             </div>
             <div className="space-y-4">
                {[
                  { label: 'Tension Coefficient', value: isProcessing ? 'Calculating...' : 'Manual Review' },
                  { label: 'Pattern Mesh Density', value: isProcessing ? 'Optimizing...' : '1240 p/sq' },
                  { label: 'Chrominance Offset', value: isProcessing ? 'Calibrating...' : 'Neutral' }
                ].map((param, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-[7px] uppercase tracking-widest text-white/20 font-bold">{param.label}</span>
                    <span className="text-[8px] font-mono text-white/60">{param.value}</span>
                  </div>
                ))}
             </div>
          </div>

          <button 
            disabled={!fileUrl || isProcessing}
            onClick={processCollection}
            className="w-full bg-transparent border border-[#C5A059] text-[#C5A059] py-5 font-bold uppercase tracking-[0.4em] text-[9px] flex items-center justify-center gap-4 hover:bg-[#C5A059] hover:text-[#050B18] transition-all disabled:opacity-20 shadow-sm"
          >
            {isProcessing ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Palette size={16} /></motion.div>
            ) : <Palette size={16} />} Browse Atelier Designs
          </button>
        </motion.section>

        {/* Right: Output */}
        <section className="lg:col-span-8 bg-[#0A1428]/20 rounded-sm p-12 border border-white/5 relative bg-gradient-to-br from-[#0A1428]/40 to-transparent min-h-[600px] overflow-hidden">
           <AnimatePresence mode="wait">
             {isProcessing ? (
               <motion.div 
                 key="processing"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="h-full flex flex-col items-center justify-center space-y-10 text-center relative overflow-hidden"
               >
                 <div className="relative">
                    <motion.div 
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="w-56 h-56 border-2 border-dashed border-[#C5A059]/40 rounded-full"
                    />
                    <motion.div 
                       animate={{ rotate: [360, 0] }}
                       transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                       className="absolute inset-4 border border-[#C5A059]/20 rounded-full border-t-[#C5A059] border-r-[#C5A059]"
                    />
                 </div>
                 <div className="space-y-4 relative z-10">
                    <h3 className="text-3xl font-serif italic text-white/90">{statusStep || 'Curating Atelier Selection...'}</h3>
                    <p className="text-[9px] uppercase tracking-[0.5em] text-[#C5A059] font-bold">Identifying Best Fits for Artisan Review</p>
                 </div>
               </motion.div>
             ) : suggestedDesigns.length > 0 ? (
               <motion.div 
                 key="gallery"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="space-y-10"
               >
                 <div className="flex justify-between items-center border-b border-white/10 pb-6">
                    <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-[#C5A059] flex items-center gap-3">
                      <CheckCircle2 size={16} className="text-[#C5A059]" /> Atelier Recommendations
                    </h2>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-white/40">Technical Iterations ready</span>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {suggestedDesigns.map((url, i) => (
                      <motion.div 
                        key={url}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setSelectedDesign(url)}
                        className={`relative cursor-pointer group bg-[#0A1428] rounded-sm overflow-hidden border transition-all ${selectedDesign === url ? 'border-[#C5A059] shadow-[0_0_40px_rgba(197,160,89,0.15)] ring-1 ring-[#C5A059]' : 'border-white/5 opacity-40 hover:opacity-100'}`}
                      >
                         <div className="aspect-[3/4] overflow-hidden grayscale-[30%] hover:grayscale-0 transition-all duration-700">
                           <img src={url} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-all duration-[3000ms]" alt="Design" referrerPolicy="no-referrer" />
                         </div>
                         <div className="p-4 flex justify-between items-center bg-[#0A1428]">
                            <div>
                              <span className="text-[8px] uppercase tracking-[0.4em] text-white/40 font-bold mb-1 block">Selection #A10{i}</span>
                              <h4 className="font-serif italic text-white/90 text-[10px]">Silhouette Evolution</h4>
                            </div>
                            {selectedDesign === url && <CheckCircle2 className="text-[#C5A059]" size={16} />}
                         </div>
                      </motion.div>
                    ))}
                 </div>

                 {selectedDesign && (
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="bg-[#050B18]/50 p-6 rounded-sm border border-[#C5A059]/20 grid grid-cols-2 md:grid-cols-4 gap-6"
                   >
                     {[
                       { label: 'Drape', val: technicalSpecs.drape },
                       { label: 'Weight', val: technicalSpecs.weight },
                       { label: 'Complexity', val: technicalSpecs.complexity },
                       { label: 'Duration', val: `${technicalSpecs.estimatedHours}h` }
                     ].map((stat, idx) => (
                       <div key={idx}>
                          <span className="block text-[7px] uppercase font-bold text-white/20 mb-1">{stat.label}</span>
                          <span className="text-white text-[10px] italic">{stat.val}</span>
                       </div>
                     ))}
                   </motion.div>
                 )}

                 {selectedDesign && (
                   <motion.button
                     initial={{ opacity: 0, y: 5 }}
                     animate={{ opacity: 1, y: 0 }}
                     onClick={handleSubmit}
                     className="w-full py-5 bg-[#C5A059] text-[#050B18] font-bold uppercase tracking-[0.4em] text-[10px] flex items-center justify-center gap-3 hover:bg-white transition-all shadow-2xl"
                   >
                     Submit to Master Collective <ChevronRight size={18} />
                   </motion.button>
                 )}
               </motion.div>
             ) : (
               <div className="h-full flex flex-col items-center justify-center space-y-8 text-center opacity-10 py-32">
                 <Palette size={100} />
                 <div className="space-y-2">
                   <h3 className="text-3xl font-serif italic">Atelier Inert.</h3>
                   <p className="text-[10px] uppercase tracking-[0.5em]">Awaiting textile analysis</p>
                 </div>
               </div>
             )}
           </AnimatePresence>
        </section>
      </div>
      <AnimatePresence>
        {viewing360 && (
          <ThreeSixtyViewer 
            imageUrl={viewing360.url}
            title={viewing360.title}
            onClose={() => setViewing360(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default DesignLab;
