import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { userService } from '../services/db';
import { UserProfile } from '../types';
import { Search, MapPin, Star, Award, ChevronRight, Scissors } from 'lucide-react';
import ArtisanPortfolioView from './ArtisanPortfolioView';

const ArtisanDirectory: React.FC = () => {
  const [tailors, setTailors] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [sortBy, setSortBy] = useState<'rating' | 'name'>('rating');
  const [selectedTailor, setSelectedTailor] = useState<UserProfile | null>(null);

  useEffect(() => {
    loadTailors();
  }, []);

  const loadTailors = async () => {
    try {
      const data = await userService.getAllTailors();
      setTailors((data as UserProfile[]) || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const cities = ['All Cities', ...Array.from(new Set(tailors.map(t => t.city).filter(Boolean)))];

  const filteredTailors = tailors.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.specialization?.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCity = selectedCity === 'All Cities' || t.city === selectedCity;
    return matchesSearch && matchesCity;
  }).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  if (loading) return (
    <div className="flex justify-center items-center py-32">
       <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-12 h-12 border-2 border-[#C5A059] border-t-transparent rounded-full shadow-[0_0_20px_rgba(197,160,89,0.2)]" />
    </div>
  );

  return (
    <div className="space-y-16 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-end gap-12 border-b border-white/10 pb-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          className="max-w-3xl space-y-4 text-left"
        >
          <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059]">The Guild</span>
          <motion.h1 className="text-7xl font-serif font-bold text-white tracking-tighter overflow-hidden">
             {"Artisan Intelligence.".split(" ").map((word, i) => (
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
            Browse our curated collective of master artisans. From traditional heritage to high-tech silhouettes, find the hands that will bring your bespoke visions to life.
          </p>
        </motion.div>

        <div className="w-full md:w-auto flex flex-col gap-6">
           <div className="flex justify-between items-center bg-[#0A1428] p-2 rounded-sm border border-white/5">
             <div className="flex gap-1">
                {cities.map(city => (
                  <button 
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-4 py-2 text-[8px] uppercase tracking-widest font-bold transition-all rounded-xs ${selectedCity === city ? 'bg-[#C5A059] text-[#050B18]' : 'text-white/30 hover:text-white/60'}`}
                  >
                    {city}
                  </button>
                ))}
             </div>
             <div className="h-6 w-[1px] bg-white/10 mx-4" />
             <select 
               value={sortBy}
               onChange={(e) => setSortBy(e.target.value as any)}
               className="bg-transparent text-[8px] uppercase font-bold tracking-widest text-[#C5A059] outline-none cursor-pointer"
             >
                <option value="rating">Sort: Master Rating</option>
                <option value="name">Sort: A-Z Index</option>
             </select>
           </div>
           <div className="relative w-full md:w-96 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#C5A059]/40 group-focus-within:text-[#C5A059] transition-colors" size={18} />
              <input 
                placeholder="Search by expertise or name..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-8 py-5 bg-[#0A1428] border border-white/5 rounded-sm italic focus:outline-none focus:border-[#C5A059]/50 transition-all text-white placeholder:text-white/10 shadow-2xl" 
              />
           </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <AnimatePresence mode="popLayout">
          {filteredTailors.map((tailor, idx) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.19, 1, 0.22, 1] }}
              key={tailor.id}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedTailor(tailor)}
              className="bg-[#0A1428] group rounded-sm shadow-2xl border border-white/5 p-8 flex flex-col justify-between hover:border-[#C5A059]/30 transition-all cursor-pointer relative overflow-hidden"
            >
               <div className="flex justify-between items-start mb-8">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                    className="w-16 h-16 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 flex items-center justify-center font-bold text-2xl rounded-sm font-serif italic shadow-inner relative z-10"
                  >
                    {tailor.name.charAt(0)}
                  </motion.div>
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col items-end mr-2">
                       <span className="text-[7px] uppercase font-bold text-[#C5A059]/40 tracking-widest leading-none mb-1">Artisan Match</span>
                       <span className="text-[10px] font-mono text-white/80 leading-none">98.4%</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-[#C5A059]/10 text-[#C5A059] rounded-sm text-[8px] font-bold border border-[#C5A059]/20">
                      <Star size={10} fill="#C5A059" /> 4.9
                    </div>
                    {idx % 3 === 0 && (
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 text-blue-400 rounded-sm text-[8px] font-bold border border-blue-500/20"
                      >
                        <Award size={10} /> VERIFIED
                      </motion.div>
                    )}
                  </div>
               </div>

               <div className="space-y-4 mb-10 relative z-10">
                  <h3 className="text-3xl font-serif italic font-bold text-white group-hover:text-[#C5A059] transition-all tracking-tight group-hover:translate-x-2">{tailor.name}</h3>
                  <motion.div 
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 text-[9px] uppercase font-bold tracking-[0.3em] text-white/30"
                  >
                    <MapPin size={10} className="text-[#C5A059]" /> {tailor.city}
                  </motion.div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {tailor.specialization?.slice(0, 2).map(spec => (
                      <span key={spec} className="px-2 py-1 bg-white/5 rounded-xs text-[7px] uppercase font-bold tracking-widest text-white/40 border border-white/10 italic">
                        {spec}
                      </span>
                    ))}
                  </div>
               </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                  <div className="flex gap-8">
                    <div className="flex flex-col">
                      <span className="text-[8px] uppercase font-bold text-white/20 tracking-tighter mb-1">Status</span>
                      <span className="text-[10px] text-[#C5A059] font-bold uppercase tracking-widest">Available</span>
                    </div>
                    <div className="flex flex-col border-l border-white/5 pl-4">
                      <span className="text-[8px] uppercase font-bold text-white/20 tracking-tighter mb-1">Crafted</span>
                      <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest">24 Units</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[9px] uppercase font-bold tracking-widest text-[#C5A059] group-hover:translate-x-2 transition-transform">
                    Browse Archive <ChevronRight size={14} />
                  </div>
                </div>
               
               <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                 <Award size={120} />
               </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {filteredTailors.length === 0 && (
        <div className="py-32 text-center bg-[#0A1428]/40 rounded-sm border border-dashed border-white/5">
           <Scissors size={48} className="mx-auto mb-8 text-[#C5A059] opacity-20" />
           <p className="font-serif italic text-3xl text-white opacity-40 tracking-tight">No artisans matching your refined criteria.</p>
           <button onClick={() => {setSearchTerm(''); setSelectedCity('All Cities');}} className="text-[10px] text-[#C5A059] mt-6 uppercase tracking-[0.4em] font-bold hover:text-white transition-colors">Reset Collective Search</button>
        </div>
      )}

      <AnimatePresence>
        {selectedTailor && (
          <ArtisanPortfolioView 
            profile={selectedTailor} 
            onClose={() => setSelectedTailor(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ArtisanDirectory;
