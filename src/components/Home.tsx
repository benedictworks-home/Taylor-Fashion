import React from 'react';
import { useAuth } from './AuthContext';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, Scissors, ShoppingBag, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import MagneticEffect from './MagneticEffect';

const TREND_DATA = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

const Home: React.FC = () => {
  const { login, user } = useAuth();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.2]);

  // Bento Parallax
  const bentoY = useTransform(scrollY, [1500, 2500], [0, 100]);
  const bentoScale = useTransform(scrollY, [1500, 2500], [1.1, 1]);

  return (
    <div className="space-y-32 pb-32">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#C5A059] z-[200] origin-left"
        style={{ scaleX }}
      />
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden rounded-sm border border-white/5">
        {/* Lattice Background */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden opacity-20">
           {[...Array(40)].map((_, i) => (
             <motion.div 
               key={i}
               className="absolute w-[1px] h-full bg-white/5"
               style={{ left: `${i * 2.5}%` }}
             />
           ))}
           {[...Array(20)].map((_, i) => (
             <motion.div 
               key={i}
               className="absolute w-full h-[1px] bg-white/5"
               style={{ top: `${i * 5}%` }}
             />
           ))}
           <motion.div 
             animate={{ top: ['0%', '100%'] }}
             transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
             className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent"
           />
        </div>

        <motion.div style={{ y: y1, scale }} className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.5, ease: [0.19, 1, 0.22, 1] }}
            src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2600&auto=format&fit=crop" 
            alt="Sophisticated African Fashion" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B18] via-[#050B18]/70 to-transparent" />
          <div className="absolute inset-0 bg-[#050B18]/30 mix-blend-overlay" />
        </motion.div>

        <div className="relative z-10 max-w-3xl text-white pl-12 lg:pl-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.span 
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.5em", opacity: 1 }}
              transition={{ delay: 0.8, duration: 1.5 }}
              className="inline-block border border-[#C5A059]/40 text-[#C5A059] px-6 py-1.5 text-[9px] uppercase font-bold bg-[#C5A059]/5"
            >
              Bespoke Atelier
            </motion.span>
            <h1 className="text-8xl font-serif font-bold leading-[1.1] tracking-tighter overflow-hidden">
               {["African", "Excellence", "Redefined."].map((word, i) => (
                 <motion.span
                   key={i}
                   initial={{ y: "100%" }}
                   animate={{ y: 0 }}
                   transition={{ delay: 1 + i * 0.2, duration: 1, ease: [0.19, 1, 0.22, 1] }}
                   className={`block ${word === "Excellence" ? "text-[#C5A059] italic pr-4" : ""}`}
                 >
                   {word}
                 </motion.span>
               ))}
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.8, duration: 1 }}
              className="text-lg font-light leading-relaxed max-w-md italic border-l border-[#C5A059]/30 pl-6"
            >
              A nexus where ancestral craftsmanship meets technical precision. Create bespoke masterpieces with the touch of a master artisan.
            </motion.p>
            <div className="flex gap-6 pt-6 -ml-2">
              {!user ? (
                <MagneticEffect strength={0.4}>
                  <button 
                    onClick={login}
                    className="bg-[#C5A059] text-[#050B18] px-12 py-5 font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-white hover:text-[#050B18] transition-all transform shadow-[0_15px_30px_rgba(197,160,89,0.2)] flex items-center gap-3"
                  >
                    Enter the Atelier <ArrowRight size={16} />
                  </button>
                </MagneticEffect>
              ) : (
                <MagneticEffect strength={0.4}>
                  <Link 
                    to="/design-lab"
                    className="bg-[#C5A059] text-[#050B18] px-12 py-5 font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-white transition-all transform shadow-[0_15px_30px_rgba(197,160,89,0.2)] flex items-center gap-3"
                  >
                    Design Lab <ArrowRight size={16} />
                  </Link>
                </MagneticEffect>
              )}
              <MagneticEffect strength={0.2}>
                <Link 
                  to="/marketplace"
                  className="bg-transparent border border-white/20 px-12 py-5 font-bold uppercase tracking-[0.2em] text-[10px] hover:border-[#C5A059] hover:text-[#C5A059] transition-all flex items-center"
                >
                  Browse Bazaar
                </Link>
              </MagneticEffect>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-20 right-20 hidden lg:block">
           <div className="flex flex-col items-end gap-2 opacity-20">
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Lagos • Accra • Dakar</span>
              <div className="w-40 h-[1px] bg-white" />
           </div>
        </div>
      </section>

      {/* Philosophy Area */}
      <section className="grid md:grid-cols-3 gap-16">
        {[
          { icon: <Sparkles size={32} />, title: "Creative Intelligence", description: "Our systems specialize in the intricate geometries of African silhouettes, from the structure of an Agbada to the drape of a Kente gown." },
          { icon: <Scissors size={32} />, title: "Artisan Network", description: "Access an elite circle of master tailors whose hands preserve the heritage of their cities, verified by our rigorous quality standard." },
          { icon: <ShoppingBag size={32} />, title: "Sourced Heritage", description: "Each textile in our Bazaar is a story of craft, ethnically sourced from local weavers and cooperatives across the continent." }
        ].map((feature, i) => (
          <FeatureCard 
            key={i}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            index={i}
          />
        ))}
      </section>

      {/* Narrative Section 1 */}
      <section className="relative h-[60vh] flex items-center overflow-hidden rounded-sm">
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
          className="relative z-10 max-w-2xl space-y-8"
        >
          <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-[#C5A059]/60">The Mission</span>
          <h2 className="text-7xl font-serif font-bold text-white leading-none tracking-tighter">
            Weaving <span className="text-[#C5A059] italic">Algorithm</span> <br /> With <span className="text-[#C5A059] italic">Ancestor.</span>
          </h2>
          <p className="text-white/40 text-lg font-light leading-relaxed max-w-lg">
            StyleLink Atelier isn't just a tool; it's a digital loom. We translate the complex mathematics of traditional patterns into interactive design matrices.
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 200, rotate: 10 }}
          whileInView={{ opacity: 0.1, x: 100, rotate: -5 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          className="absolute right-0 top-0 text-[30rem] font-serif font-bold text-white pointer-events-none select-none opacity-5 italic"
        >
          A
        </motion.div>
      </section>

      {/* Narrative Section 2 - Technical Floating Data */}
      <section className="relative py-32 overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02] font-mono text-[10px] space-y-1 select-none pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div 
              key={i}
              initial={{ x: -100 }}
              animate={{ x: 100 }}
              transition={{ duration: 20 + i, repeat: Infinity, ease: "linear", repeatType: "reverse" }}
              className="whitespace-nowrap"
            >
              {"SCAN_SILHOUETTE_DNA_00" + i + "_MODEL_V4_PATTERN_CRAFT_ACTIVE_LATENCY_42MS_".repeat(10)}
            </motion.div>
          ))}
        </div>
        
        <div className="container mx-auto px-12 relative z-10 flex flex-col md:flex-row items-center gap-20">
           <div className="flex-1 space-y-6">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-[10px] uppercase font-bold tracking-[0.8em] text-[#C5A059]"
              >
                Technical Fabric Analysis
              </motion.span>
              <h2 className="text-6xl font-serif font-bold text-white tracking-widest leading-none italic">Digital <br />DNA.</h2>
              <p className="text-white/30 font-light leading-relaxed max-w-sm italic">
                Our proprietary systems analyze the structure of hand-woven textiles to ensure digital renders maintain perfect physical accuracy.
              </p>
           </div>
           
           <div className="flex-1 grid grid-cols-2 gap-4">
              {[
                "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1520004434532-668416a08753?q=80&w=2600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2600&auto=format&fit=crop"
              ].map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 1, ease: [0.19, 1, 0.22, 1] }}
                  className="aspect-square rounded-sm overflow-hidden border border-white/5 grayscale hover:grayscale-0 transition-all duration-700"
                >
                  <img src={img} className="w-full h-full object-cover" alt="Technical swatch" referrerPolicy="no-referrer" />
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Bento Grid Showcase */}
      <section className="container mx-auto px-12">
        <div className="flex justify-between items-end mb-16 border-b border-white/5 pb-8">
           <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.8em] text-[#C5A059]">Digital Scarcity</span>
              <h2 className="text-6xl font-serif font-bold text-white tracking-widest leading-none">Limited <br /> <span className="italic">Drops.</span></h2>
           </div>
           <Link to="/marketplace" className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/40 hover:text-[#C5A059] transition-colors flex items-center gap-4 group mb-4">
              Access Full Grid <ArrowRight size={16} className="group-hover:translate-x-3 transition-transform" />
           </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[800px]">
          {/* Main Hero Card */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 md:row-span-2 relative rounded-sm overflow-hidden border border-white/5 group"
          >
            <motion.img 
              style={{ y: bentoY, scale: bentoScale }}
              src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2600&auto=format&fit=crop" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
              alt="Hero drop" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent" />
            
            {/* Metadata Tooltip */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="absolute top-6 right-6 bg-[#C5A059] text-[#050B18] p-4 text-[7px] font-bold uppercase tracking-widest space-y-1 pointer-events-none z-20"
            >
               <p>Model: Neural_V4</p>
               <p>Origin: Lagos Central</p>
               <p>Density: 420 GSM</p>
            </motion.div>

            <div className="absolute bottom-12 left-12 space-y-4">
               <span className="bg-[#C5A059] text-[#050B18] px-4 py-1 text-[8px] font-bold uppercase tracking-widest rounded-sm">Masterpiece #42</span>
               <h3 className="text-4xl font-serif italic text-white font-bold">Royal Gold DNA</h3>
            </div>
          </motion.div>

          {/* Secondary Cards */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 relative rounded-sm overflow-hidden border border-white/5 group"
          >
             <motion.img 
              style={{ scale: bentoScale }}
              src="https://images.unsplash.com/photo-1520004434532-668416a08753?q=80&w=2600&auto=format&fit=crop" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
              alt="Secondary drop" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#050B18]/40" />
            <div className="absolute inset-0 flex items-center justify-center">
               <h4 className="text-2xl font-serif italic text-white font-bold tracking-tighter">Azure Silhouette</h4>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="relative rounded-sm overflow-hidden border border-white/5 group bg-[#0A1428]"
          >
             <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <Scissors className="text-[#C5A059]/40" size={32} />
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/60">Bespoke Audit</span>
                <p className="text-[10px] text-white/20 italic">24h Response Rate</p>
             </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="relative rounded-sm overflow-hidden border border-white/5 group"
          >
             <img 
              src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2600&auto=format&fit=crop" 
              className="w-full h-full object-cover grayscale brightness-50" 
              alt="Small drop" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
               <Sparkles className="text-[#C5A059]" size={24} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Middle Showcase */}
      <section className="relative py-24 overflow-hidden rounded-sm border-t border-b border-white/5 bg-[#0A1428]/30">
         <div className="container mx-auto flex flex-col md:flex-row gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="flex-1 order-2 md:order-1"
            >
              <div className="relative group">
                <div className="absolute -inset-4 border border-[#C5A059]/20 group-hover:border-[#C5A059]/40 transition-colors" />
                <img 
                   src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2600&auto=format&fit=crop" 
                   alt="Tailoring Excellence" 
                   className="rounded-sm shadow-2xl relative z-10 scale-105 hover:scale-100 grayscale hover:grayscale-0 transition-all duration-[3000ms]" 
                   referrerPolicy="no-referrer"
                   loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="flex-1 space-y-8 order-1 md:order-2"
            >
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#C5A059]">The Collective</span>
                <h2 className="text-6xl font-serif font-bold text-white leading-tight">Beyond <span className="text-[#C5A059] italic">Fashion.</span></h2>
                <p className="text-white/50 text-xl leading-relaxed font-light italic border-l-2 border-[#C5A059] pl-8">
                  "StyleLink is the bridge between our glorious past and a technically advanced future. We don't just sew garments; we architect identity."
                </p>
                <div className="flex gap-16 pt-8">
                  <div className="space-y-1">
                    <span className="block text-5xl font-serif text-[#C5A059] font-bold tracking-tighter">Gold</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold opacity-30">Status Standard</span>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-5xl font-serif text-[#C5A059] font-bold tracking-tighter">24/7</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold opacity-30">Atelier Access</span>
                  </div>
                </div>
            </motion.div>
         </div>
      </section>

      {/* Master Ledger Feature Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#050B18] via-[#0A1428] to-[#050B18] py-32 rounded-sm border border-white/5">
        <div className="container mx-auto px-12 flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <span className="text-[10px] uppercase font-bold tracking-[0.8em] text-[#C5A059]">Immutable Provenance</span>
            <h2 className="text-7xl font-serif font-bold text-white leading-tight tracking-tighter">The <br /><span className="text-[#C5A059] italic">Master Ledger.</span></h2>
            <p className="text-white/40 text-xl font-light leading-relaxed max-w-lg italic">
              Every garment created within StyleLink is minted onto a decentralized provenance ledger. We ensure that your bespoke identity is mathematically unique and artistically protected.
            </p>
            <div className="flex gap-12 py-4">
               <div>
                  <span className="block text-3xl font-serif text-[#C5A059] font-bold">100%</span>
                  <span className="text-[9px] uppercase tracking-widest font-bold opacity-30">Authenticity Sync</span>
               </div>
               <div className="w-[1px] h-12 bg-white/10" />
               <div>
                  <span className="block text-3xl font-serif text-[#C5A059] font-bold">SHA-256</span>
                  <span className="text-[9px] uppercase tracking-widest font-bold opacity-30">Artisan Encryption</span>
               </div>
            </div>
            <Link to="/ledger" className="inline-flex items-center gap-4 text-[#C5A059] font-bold uppercase tracking-[0.4em] text-[10px] group hover:text-white transition-all">
               Audit the Ledger <ArrowRight size={18} className="group-hover:translate-x-3 transition-transform duration-500" />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative"
          >
             <div className="bg-[#050B18] p-10 rounded-sm border border-[#C5A059]/20 shadow-[0_0_100px_rgba(197,160,89,0.1)] space-y-6">
                {[
                  { tx: '0x842...102', type: 'Design Mint', status: 'Secured' },
                  { tx: '0x3e9...f12', type: 'Artisan Seal', status: 'Verified' },
                  { tx: '0x9dc...c44', type: 'Ledger Audit', status: 'Success' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                     <div className="space-y-1">
                        <span className="text-[7px] text-[#C5A059]/40 font-mono block uppercase">{item.tx}</span>
                        <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest">{item.type}</span>
                     </div>
                     <span className="text-[8px] uppercase font-bold text-green-500/60 bg-green-500/5 px-2 py-1 rounded-sm border border-green-500/10">{item.status}</span>
                  </div>
                ))}
             </div>
             {/* Technical Cursor Float Effect */}
             <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-12 -right-12 w-24 h-24 bg-[#0A1428] border border-[#C5A059]/40 flex items-center justify-center rounded-sm shadow-2xl"
             >
                <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-ping" />
             </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Market Trends Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="space-y-12"
      >
        <div className="flex items-end justify-between border-b border-white/10 pb-12">
           <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059]">Market Intelligence</span>
              <h2 className="text-6xl font-serif font-bold text-white tracking-tighter">Style <span className="text-[#C5A059] italic">Velocity.</span></h2>
           </div>
           <BarChart3 className="text-[#C5A059] opacity-20" size={80} />
        </div>
        <div className="h-[400px] w-full bg-[#0A1428] p-8 rounded-sm border border-white/5 shadow-2xl">
           <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={50}>
              <AreaChart data={TREND_DATA}>
                 <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#C5A059" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                    </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                 <XAxis 
                    dataKey="name" 
                    stroke="#ffffff10" 
                    tick={{ fill: '#ffffff30', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    dy={10}
                 />
                 <YAxis hide />
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#050B18', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '4px' }}
                    labelStyle={{ color: '#C5A059', fontWeight: 'bold', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                    itemStyle={{ color: '#ffffff', fontSize: '12px' }}
                 />
                 <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#C5A059" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                 />
              </AreaChart>
           </ResponsiveContainer>
        </div>
      </motion.section>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.8 }}
    whileHover={{ y: -8 }}
    className="p-10 bg-[#0A1428] border border-white/10 hover:border-[#C5A059]/50 transition-all shadow-2xl group"
  >
    <div className="mb-8 text-[#C5A059] scale-110 group-hover:scale-100 transition-transform duration-[1500ms]">{icon}</div>
    <h3 className="text-xl font-serif font-bold text-white mb-4 tracking-tight">{title}</h3>
    <p className="text-white/40 leading-relaxed font-light text-sm italic">{description}</p>
  </motion.div>
);

export default Home;
