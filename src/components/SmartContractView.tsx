import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Hash, Database, Link as LinkIcon, Activity, Search, CheckCircle, ShieldAlert } from 'lucide-react';

const TRANSACTIONS = [
  { id: '0x84f...a29', type: 'Design Mint', artisan: 'Maison Lagos', client: 'B. Work', date: '2026-05-02', status: 'Secured' },
  { id: '0x21a...b88', type: 'Textile Audit', artisan: 'Grand Bazaar', client: 'System', date: '2026-05-01', status: 'Verified' },
  { id: '0x3e9...f12', type: 'Commission Seal', artisan: 'Senegal Guild', client: 'J. Doe', date: '2026-04-30', status: 'Secured' },
  { id: '0x9dc...c44', type: 'Design Verification', artisan: 'StyleLink Atelier', client: 'A. Smith', date: '2026-04-29', status: 'Verified' },
];

const SmartContractView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-24 space-y-24">
      <header className="space-y-6 text-center max-w-3xl mx-auto">
        <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059]">Immutable Provenance</span>
        <h1 className="text-6xl font-serif font-bold text-white tracking-tighter">The <span className="text-[#C5A059] italic">Master Ledger.</span></h1>
        <p className="text-white/40 italic font-light text-lg">
          Every silhouette is etched into a neural ledger, ensuring absolute authenticity and artisanal ownership.
        </p>
      </header>

      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
           <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-white/60 flex items-center gap-4">
                 <Activity size={16} className="text-[#C5A059]" /> Live Transaction Stream
              </h2>
              <span className="text-[9px] uppercase font-bold text-[#C5A059] bg-[#C5A059]/10 px-4 py-1 rounded-sm border border-[#C5A059]/30">Block #8,429,102</span>
           </div>

           <div className="space-y-4">
              {TRANSACTIONS.map((tx, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={tx.id}
                  className="bg-[#0A1428] p-6 rounded-sm border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-[#C5A059]/30 transition-all"
                >
                   <div className="flex items-center gap-6">
                      <div className="p-3 bg-white/5 rounded-sm text-[#C5A059]">
                         <Hash size={18} />
                      </div>
                      <div>
                         <span className="block text-[8px] uppercase tracking-widest text-[#C5A059] font-mono leading-none mb-1">{tx.id}</span>
                         <h4 className="text-white font-serif italic text-lg">{tx.type}</h4>
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-12 text-[9px] uppercase font-bold tracking-widest text-white/30">
                      <div>
                         <span className="block text-[7px] text-white/10 mb-1">Artisan</span>
                         <span className="text-white/60">{tx.artisan}</span>
                      </div>
                      <div>
                         <span className="block text-[7px] text-white/10 mb-1">Status</span>
                         <span className="text-green-500/60 flex items-center gap-2"><ShieldCheck size={12} /> {tx.status}</span>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
           <div className="bg-gradient-to-br from-[#C5A059]/20 to-[#0A1428] p-10 rounded-sm border border-[#C5A059]/30 space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                 <Database size={100} />
              </div>
              <div className="space-y-4 relative z-10">
                 <span className="text-[9px] uppercase font-bold tracking-[0.5em] text-[#C5A059]">Network Analytics</span>
                 <h3 className="text-3xl font-serif italic text-white leading-tight">Ledger Scalability Protocol</h3>
              </div>
              <div className="space-y-6 relative z-10">
                 {[
                   { label: 'Blockchain Nodes', value: '1,420' },
                   { label: 'Total Objects Secured', value: '84,291' },
                   { label: 'Provenance Confidence', value: '99.99%' }
                 ].map((stat, i) => (
                   <div key={i} className="flex justify-between items-center border-b border-white/5 pb-4">
                      <span className="text-[8px] uppercase tracking-widest text-white/40 font-bold">{stat.label}</span>
                      <span className="text-sm font-serif italic text-[#C5A059]">{stat.value}</span>
                   </div>
                 ))}
              </div>
           </div>

           <div className="bg-[#0A1428] p-10 rounded-sm border border-white/5 space-y-8">
              <div className="space-y-4">
                 <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-[#C5A059]">Provenance Validator</h3>
                 <p className="text-[10px] text-white/40 italic">Input a Maison Hash to verify provenance integrity.</p>
              </div>
              
              <div className="relative">
                 <input 
                   type="text" 
                   placeholder="Enter Hash (0x...)" 
                   className="w-full bg-[#050B18] border border-white/10 p-5 pr-12 text-[10px] font-mono text-white/80 focus:outline-none focus:border-[#C5A059]/40 transition-all rounded-sm"
                 />
                 <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white/10" size={16} />
              </div>

              <div className="flex items-center gap-4 p-5 bg-green-500/5 border border-green-500/10 rounded-sm">
                 <CheckCircle className="text-green-500/50" size={16} />
                 <div className="flex-1">
                    <span className="block text-[8px] uppercase font-bold text-green-500/60 tracking-widest">Protocol Verified</span>
                    <span className="text-[10px] font-mono text-green-500/40">Checksum: Valid [8429]</span>
                 </div>
              </div>
           </div>

           <div className="bg-[#0A1428] p-10 rounded-sm border border-white/5 space-y-6">
              <div className="flex items-center gap-4">
                 <LinkIcon size={20} className="text-[#C5A059]" />
                 <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-white/60">Cross-Maison Sync</h3>
              </div>
              <p className="text-[10px] text-white/40 italic leading-relaxed">
                 Our proprietary ledger ensures that every design synthesis is unique and cannot be duplicated without artisan authorization.
              </p>
              <div className="pt-4 flex gap-4">
                 <div className="w-full h-1 bg-[#C5A059]/20 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-1/3 h-full bg-[#C5A059]"
                    />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SmartContractView;
