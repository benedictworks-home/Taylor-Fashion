import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, Filter, ArrowRight, Orbit } from 'lucide-react';
import ThreeSixtyViewer from './ThreeSixtyViewer';
import FabricDetailModal from './FabricDetailModal';

interface Fabric {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  origin: string;
  spectralData: {
    weaveDensity: string;
    chrominance: string;
    threadCount: number;
  };
}

const FABRICS: Fabric[] = [
  { 
    id: '1', 
    name: 'Royal Gold Ankara', 
    price: 12500, 
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2600&auto=format&fit=crop', 
    category: 'Ankara', 
    origin: 'Nigeria',
    spectralData: { weaveDensity: 'High Gamma', chrominance: 'Stable', threadCount: 840 }
  },
  { 
    id: '2', 
    name: 'Deep Indigo Lace', 
    price: 24000, 
    image: 'https://images.unsplash.com/photo-1520004434532-668416a08753?q=80&w=2600&auto=format&fit=crop', 
    category: 'Lace', 
    origin: 'Senegal',
    spectralData: { weaveDensity: 'Ultra Fine', chrominance: 'Infinite', threadCount: 1200 }
  },
  { id: '3', name: 'White Silk Brocade', price: 35000, image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2600&auto=format&fit=crop', category: 'Brocade', origin: 'Mali', spectralData: { weaveDensity: 'Complex Matrix', chrominance: 'Pure', threadCount: 960 } },
  { id: '4', name: 'Kente Heritage Print', price: 18000, image: 'https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2600&auto=format&fit=crop', category: 'Kente', origin: 'Ghana', spectralData: { weaveDensity: 'Traditional Heavy', chrominance: 'Multi-Spectral', threadCount: 650 } },
  { id: '5', name: 'Vibrant Wax Print', price: 8500, image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2600&auto=format&fit=crop', category: 'Ankara', origin: 'Ivory Coast', spectralData: { weaveDensity: 'Standard Alpha', chrominance: 'Warm', threadCount: 420 } },
  { id: '6', name: 'Aso Oke (Handwoven)', price: 45000, image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=2600&auto=format&fit=crop', category: 'Traditional', origin: 'Nigeria', spectralData: { weaveDensity: 'Artisan Irregular', chrominance: 'Organic', threadCount: 580 } },
];

const FabricMarketplace: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [viewing360, setViewing360] = React.useState<{url: string, title: string} | null>(null);
  const [selectedFabric, setSelectedFabric] = React.useState<Fabric | null>(null);

  const categories = ['All', 'Ankara', 'Lace', 'Brocade', 'Kente', 'Traditional'];

  const filteredFabrics = React.useMemo(() => {
    return FABRICS.filter(f => {
      const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           f.origin.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || f.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <div className="space-y-24 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-end gap-12 border-b border-white/10 pb-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          className="max-w-3xl space-y-4"
        >
          <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059]">The Grand Bazaar</span>
          <motion.h1 className="text-7xl font-serif font-bold text-white tracking-tighter overflow-hidden">
            {"Exquisite Textiles".split(" ").map((word, i) => (
              <motion.span 
                key={i} 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                className={i === 1 ? "text-[#C5A059] italic text-5xl leading-none inline-block ml-4" : "inline-block"}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <p className="text-white/40 font-light leading-relaxed italic text-lg max-w-xl">
            Sourced directly from the artistic heart of the continent. Select your canvas for your next bespoke design.
          </p>
          <div className="flex items-center gap-4 text-[8px] uppercase tracking-[0.4em] font-bold text-[#C5A059]/40">
             <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
             Spectral Sensors Calibrated • Batch #429
          </div>
        </motion.div>
        
        <div className="w-full md:w-auto flex flex-col gap-6">
           <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-[9px] uppercase tracking-widest font-bold whitespace-nowrap transition-all border-b-2 ${activeCategory === cat ? 'border-[#C5A059] text-[#C5A059]' : 'border-transparent text-white/30 hover:text-white/60'}`}
                >
                  {cat}
                </button>
              ))}
           </div>
           <div className="relative w-full md:w-96 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#C5A059]/40 group-focus-within:text-[#C5A059] transition-colors" size={18} />
              <input 
                placeholder="Locate rare materials..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-8 py-5 bg-[#0A1428] border border-white/5 rounded-sm italic focus:outline-none focus:border-[#C5A059]/50 transition-all text-white placeholder:text-white/10 shadow-2xl" 
              />
           </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {filteredFabrics.map((fabric, idx) => (
            <motion.div 
               layout
               initial={{ opacity: 0, y: 80 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ 
                 duration: 1.2, 
                 delay: (idx % 3) * 0.2, 
                 ease: [0.19, 1, 0.22, 1],
                 opacity: { duration: 0.8 } 
               }}
               key={fabric.id}
               className="group cursor-pointer"
               onClick={() => setSelectedFabric(fabric)}
            >
               <div className="relative aspect-[3/4] overflow-hidden mb-8 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 grayscale-[50%] group-hover:grayscale-0 transition-all duration-1000">
                  <motion.img 
                     initial={{ scale: 1.15, opacity: 0 }}
                     whileInView={{ scale: 1, opacity: 1 }}
                     viewport={{ once: true }}
                     transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
                     src={fabric.image} 
                     className="w-full h-full object-cover scale-110 transition-transform duration-[3000ms] group-hover:scale-100" 
                     alt={fabric.name} 
                     referrerPolicy="no-referrer" 
                     loading="lazy" 
                  />
                  <motion.div 
                     initial={{ top: "-100%" }}
                     whileHover={{ top: "200%" }}
                     transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                     className="absolute left-0 w-full h-[1px] bg-[#C5A059] shadow-[0_0_20px_#C5A059] z-20 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute top-6 left-6 flex flex-col gap-2 items-start z-30">
                     <div className="bg-[#050B18]/60 backdrop-blur-md px-5 py-1.5 text-[8px] uppercase font-bold tracking-[0.3em] text-[#C5A059] rounded-sm border border-[#C5A059]/30">
                        {fabric.category}
                     </div>
                     {Number(fabric.price) > 30000 && (
                        <div className="bg-[#C5A059] text-[#050B18] px-3 py-1 text-[7px] font-bold uppercase tracking-widest rounded-sm animate-pulse">
                           Limited DNA
                        </div>
                     )}
                  </div>
                  
                  <div className="absolute top-6 right-6 flex items-center gap-2 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30">
                     <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                     <span className="text-[7px] uppercase font-bold text-white/60 tracking-widest">Artisan Presence</span>
                  </div>

                  {/* Spectral Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#050B18] to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-30 pointer-events-none">
                     <div className="space-y-3">
                        <div className="flex justify-between items-center text-[7px] uppercase font-bold text-[#C5A059] tracking-[0.2em] border-b border-[#C5A059]/20 pb-1 font-mono">
                           <span>Spectral Signature</span>
                           <span>Ready</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                              <span className="block text-[6px] uppercase font-bold text-white/30 mb-0.5 tracking-widest">Weave Density</span>
                              <span className="text-[8px] text-white/80 font-mono italic">{fabric.spectralData.weaveDensity}</span>
                           </div>
                           <div>
                              <span className="block text-[6px] uppercase font-bold text-white/30 mb-0.5 tracking-widest">CHROMA</span>
                              <span className="text-[8px] text-white/80 font-mono italic">{fabric.spectralData.chrominance}</span>
                           </div>
                           <div className="col-span-2">
                              <span className="block text-[6px] uppercase font-bold text-white/30 mb-0.5 tracking-widest">Thread Count</span>
                              <span className="text-[8px] text-white/80 font-mono italic">{fabric.spectralData.threadCount} TPI</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="absolute inset-0 bg-[#050B18]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-20">
                     <button 
                        onClick={(e) => { e.stopPropagation(); setViewing360({ url: fabric.image, title: fabric.name }); }}
                        className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-[#C5A059] hover:text-[#050B18] transition-all hover:scale-110"
                        title="Technical 360° Inspection"
                     >
                        <Orbit size={16} />
                     </button>
                     <div className="bg-[#C5A059] text-[#050B18] w-10 h-10 flex items-center justify-center rounded-full shadow-2xl scale-0 group-hover:scale-100 transition-all duration-500 rotate-45 group-hover:rotate-0">
                        <ShoppingBag size={16} />
                     </div>
                  </div>
               </div>
               
               <div className="flex justify-between items-start border-l border-white/5 pl-6 py-1">
                  <div className="space-y-1">
                     <motion.span 
                        whileHover={{ letterSpacing: "0.5em" }}
                        transition={{ duration: 0.3 }}
                        className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold block cursor-default"
                     >
                        {fabric.origin}
                     </motion.span>
                     <h3 className="text-2xl font-serif italic font-bold text-white group-hover:text-[#C5A059] transition-all tracking-tight group-hover:translate-x-2">
                        {fabric.name}
                     </h3>
                  </div>
                  <span className="text-xl font-serif italic font-bold text-[#C5A059] bg-[#C5A059]/5 px-3 py-1 rounded-sm">₦{fabric.price.toLocaleString()}</span>
               </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      <AnimatePresence>
        {viewing360 && (
          <ThreeSixtyViewer 
            imageUrl={viewing360.url}
            title={viewing360.title}
            onClose={() => setViewing360(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedFabric && (
          <FabricDetailModal 
            fabric={selectedFabric}
            onClose={() => setSelectedFabric(null)}
          />
        )}
      </AnimatePresence>

      {/* Specialty Banner */}
      <section className="relative h-[500px] rounded-sm overflow-hidden flex items-center bg-[#050B18] border border-white/5 shadow-2xl">
         <motion.div 
           initial={{ opacity: 0, scale: 1.1 }}
           whileInView={{ opacity: 0.2, scale: 1 }}
           transition={{ duration: 2 }}
           className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-[3000ms]"
         >
            <img 
              src="https://images.unsplash.com/photo-1544441892-0b73c9db8d78?q=80&w=2600&auto=format&fit=crop" 
              className="w-full h-full object-cover" 
              alt="Textile artisans" 
              referrerPolicy="no-referrer"
            />
         </motion.div>
         <div className="absolute inset-0 bg-gradient-to-r from-[#050B18] via-[#050B18]/90 to-transparent" />
         
         <div className="relative z-10 p-24 max-w-3xl space-y-8">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059]"
            >
              Ancestral Craft
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl font-serif font-bold text-white leading-[1.1] tracking-tighter"
            >
              Artisanal Sourcing <br /> For <span className="text-[#C5A059] italic text-5xl leading-none">Modern Nobility</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/40 font-light leading-relaxed italic text-lg max-w-xl"
            >
              Every textile is vetted for authenticity and structural integrity. We partner with elite cooperatives to bring you the finest hand-woven and wax-printed silhouettes.
            </motion.p>
            <motion.button 
              whileHover={{ x: 10 }}
              className="flex items-center gap-4 group text-[#C5A059] font-bold uppercase tracking-[0.4em] text-[10px] hover:text-white transition-all pt-4"
            >
               Audit Our Methodology <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform duration-500" />
            </motion.button>
         </div>
         <div className="absolute bottom-0 right-0 p-12 text-white/5 pointer-events-none">
            <ShoppingBag size={200} />
         </div>
      </section>
    </div>
  );
};

export default FabricMarketplace;
