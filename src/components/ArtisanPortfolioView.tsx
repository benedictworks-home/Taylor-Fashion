import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, MapPin, Briefcase, Award } from 'lucide-react';
import { UserProfile, Review } from '../types';
import { reviewService } from '../services/db';
import { useNotifications } from './NotificationContext';

interface ArtisanPortfolioViewProps {
  profile: UserProfile;
  onClose: () => void;
}

const ArtisanPortfolioView: React.FC<ArtisanPortfolioViewProps> = ({ profile, onClose }) => {
  const { showNotification } = useNotifications();
  const [activeTab, setActiveTab] = useState<'creations' | 'critiques'>('creations');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  useEffect(() => {
    if (activeTab === 'critiques') {
      loadReviews();
    }
  }, [activeTab]);

  const loadReviews = async () => {
    setLoadingReviews(true);
    const data = await reviewService.getTailorReviews(profile.uid);
    setReviews((data as Review[]) || []);
    setLoadingReviews(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#050B18]/95 backdrop-blur-2xl z-[100] flex items-center justify-center p-4 md:p-12 overflow-y-auto"
    >
      <div className="bg-[#0A1428] w-full max-w-7xl min-h-[90vh] rounded-sm border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] flex flex-col relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C5A059]/5 blur-[150px] -z-10 rounded-full" />
        
        {/* Header Section */}
        <div className="p-8 md:p-16 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div className="space-y-6 flex-1 text-left">
             <div className="flex items-center gap-4">
                <span className="px-4 py-1.5 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 text-[8px] uppercase font-bold tracking-[0.4em] rounded-sm">Verified Artisan</span>
                <div className="flex items-center gap-1.5 text-[#C5A059]">
                   <Star size={14} fill="#C5A059" />
                   <span className="text-sm font-serif font-bold italic">{profile.rating || 4.9}</span>
                   <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold ml-2">Legacy Score</span>
                </div>
             </div>
             <div className="space-y-2">
                <h2 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tighter leading-none">{profile.name}</h2>
                <p className="text-2xl md:text-3xl font-serif italic text-white/40 max-w-3xl leading-relaxed">"{profile.bio || 'Interpreting modern silhouettes through traditional artisan intelligence.'}"</p>
             </div>
          </div>
          
          <div className="flex flex-col items-end gap-6 text-right">
             <button 
               onClick={onClose} 
               className="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-[#C5A059] text-white hover:text-[#050B18] border border-white/10 hover:border-[#C5A059] rounded-sm transition-all group"
             >
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] group-hover:pr-2 transition-all">Exit Viewer</span>
                <X size={24} strokeWidth={1.5} className="group-hover:rotate-90 transition-transform duration-500" />
             </button>
             <div className="flex gap-4">
                <div className="text-right">
                   <p className="text-[8px] uppercase tracking-widest font-bold text-white/20 mb-1">Station</p>
                   <p className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2 justify-end text-right"><MapPin size={14} className="text-[#C5A059]" /> {profile.city}</p>
                </div>
                <div className="w-[1px] h-10 bg-white/10" />
                <div className="text-right">
                   <p className="text-[8px] uppercase tracking-widest font-bold text-white/20 mb-1">Guild Standing</p>
                   <p className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2 justify-end text-right"><Award size={14} className="text-[#C5A059]" /> Mastery Phase III</p>
                </div>
             </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-16 py-6 border-b border-white/5 flex flex-col md:flex-row justify-between items-center gap-12">
           <div className="flex gap-12">
              {[
                { id: 'creations', label: 'Artisan Creations', icon: <Briefcase size={14} /> },
                { id: 'critiques', label: 'Guild Critiques', icon: <Star size={14} /> }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-3 text-[10px] uppercase font-bold tracking-[0.4em] transition-all pb-4 relative ${
                    activeTab === tab.id ? 'text-[#C5A059]' : 'text-white/20 hover:text-white/40'
                  }`}
                >
                  {tab.icon} {tab.label}
                  {activeTab === tab.id && (
                    <motion.div layoutId="profileTab" className="absolute bottom-0 inset-x-0 h-[2px] bg-[#C5A059]" />
                  )}
                </button>
              ))}
           </div>

           <motion.button
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.98 }}
             className="px-10 py-4 bg-[#C5A059] text-[#050B18] text-[10px] uppercase font-bold tracking-[0.4em] rounded-sm shadow-[0_10px_40px_rgba(197,160,89,0.3)] hover:bg-white transition-all"
             onClick={() => {
                showNotification('Bespoke Consultation Request Broadcasted to ' + profile.name, 'success');
             }}
           >
             Request High-Fidelity Consultation
           </motion.button>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-8 md:p-16 overflow-y-auto custom-scrollbar">
           <AnimatePresence mode="wait">
             {activeTab === 'creations' ? (
               <motion.div
                 key="creations"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
                 className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
               >
                 {profile.portfolio?.map((item, idx) => (
                   <motion.div
                     key={item.id}
                     initial={{ opacity: 0, y: 50 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: idx * 0.1, duration: 0.8 }}
                     className="group space-y-6"
                   >
                     <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10 bg-[#050B18] relative group flex items-end">
                       <motion.img 
                         initial={{ scale: 1.2, opacity: 0 }}
                         whileInView={{ scale: 1, opacity: 1 }}
                         viewport={{ once: true }}
                         transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] }}
                         src={item.imageUrl} 
                         className="absolute inset-0 w-full h-full object-cover scale-110 grayscale-[30%] group-hover:grayscale-0 group-hover:scale-100 transition-all duration-[3000ms]" 
                         alt={item.title} 
                         referrerPolicy="no-referrer"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent opacity-60" />
                       <div className="relative p-8 w-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-[#050B18]/80 backdrop-blur-md border-t border-white/10">
                          <motion.span 
                            whileHover={{ letterSpacing: "0.4em" }}
                            className="text-[8px] uppercase tracking-widest text-[#C5A059] block mb-2 cursor-default transition-all"
                          >
                            {item.fabricCategory || 'Premium Textile'}
                          </motion.span>
                          <h4 className="text-xl font-serif italic text-white font-bold group-hover:text-[#C5A059] transition-colors">{item.title}</h4>
                       </div>
                     </div>
                   </motion.div>
                 ))}
                 {(!profile.portfolio || profile.portfolio.length === 0) && (
                   <div className="col-span-full py-40 text-center opacity-20 italic font-serif text-3xl">No conceptual creations archived.</div>
                 )}
               </motion.div>
             ) : (
               <motion.div
                 key="critiques"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
                 className="max-w-4xl mx-auto space-y-12"
               >
                 {loadingReviews ? (
                    <div className="py-20 flex justify-center">
                       <div className="w-10 h-10 border-2 border-[#C5A059] border-t-transparent rounded-full animate-spin" />
                    </div>
                 ) : (
                   <div className="space-y-8">
                     {reviews.map((review) => (
                       <div key={review.id} className="p-10 bg-[#050B18] border border-white/5 rounded-sm space-y-6 hover:border-[#C5A059]/20 transition-all">
                          <div className="flex justify-between items-center">
                             <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[10px] text-white/20 font-bold uppercase">
                                   {review.customerName.charAt(0)}
                                </div>
                                <span className="text-[10px] uppercase font-bold tracking-widest text-white/60">{review.customerName}</span>
                             </div>
                             <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(s => (
                                  <Star key={s} size={12} fill={s <= review.rating ? '#C5A059' : 'transparent'} className={s <= review.rating ? 'text-[#C5A059]' : 'text-white/10'} />
                                ))}
                             </div>
                          </div>
                          <p className="text-xl font-serif italic text-white/50 leading-relaxed">"{review.comment}"</p>
                          <span className="block text-[8px] uppercase tracking-tighter text-white/10 font-bold text-right">Ledger Verified: {review.createdAt.toDate().toLocaleDateString()}</span>
                       </div>
                     ))}
                     {reviews.length === 0 && (
                       <div className="py-40 text-center opacity-20 italic font-serif text-3xl font-light tracking-tight">No critiques archived in the collective ledger.</div>
                     )}
                   </div>
                 )}
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default ArtisanPortfolioView;
