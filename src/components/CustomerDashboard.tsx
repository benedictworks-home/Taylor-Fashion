import React, { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { designService, bidService, userService } from '../services/db';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, CheckCircle, Gavel, MapPin, ExternalLink, ChevronRight, Sparkles, Scissors, Eye, MessageSquare, X, Palette } from 'lucide-react';
import { DesignRequest, Bid, UserProfile } from '../types';
import ArtisanPortfolioView from './ArtisanPortfolioView';
import DiscussionThread from './DiscussionThread';
import ReviewModal from './ReviewModal';
import ProjectTimeline from './ProjectTimeline';
import MeasurementForm from './MeasurementForm';
import MagneticEffect from './MagneticEffect';
import { Package, ShieldCheck, Infinity } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const CustomerDashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState<'commissions' | 'measurements'>('commissions');
  const [requests, setRequests] = useState<DesignRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<DesignRequest | null>(null);
  const [bids, setBids] = useState<Bid[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewingPortfolio, setViewingPortfolio] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState({ totalBids: 0, avgAmount: 0 });
  const [activeBid, setActiveBid] = useState<Bid | null>(null);
  const [showReviewModal, setShowReviewModal] = useState<Bid | null>(null);
  const [showDigitalPassport, setShowDigitalPassport] = useState<DesignRequest | null>(null);

  useEffect(() => {
    if (user) {
      loadRequests();
    }
  }, [user]);

  useEffect(() => {
    if (requests.length > 0) {
      calculateStats();
    }
  }, [requests]);

  const calculateStats = async () => {
    try {
      const allBidsPromises = requests.map(r => bidService.getBidsForRequest(r.id));
      const allBidsResults = await Promise.all(allBidsPromises);
      const flattenedBids = (allBidsResults.flat() as Bid[]).filter(b => b);
      
      const totalBids = flattenedBids.length;
      const totalAmount = flattenedBids.reduce((sum, b) => sum + (b?.amount || 0), 0);
      const avgAmount = totalBids > 0 ? totalAmount / totalBids : 0;

      setStats({ totalBids, avgAmount });
    } catch (err) {
      console.error('Error calculating stats:', err);
    }
  };

  const loadRequests = async () => {
    if (!user) return;
    const data = await designService.getCustomerRequests(user.uid);
    setRequests((data as DesignRequest[]) || []);
    setLoading(false);
  };

  const loadBids = async (request: DesignRequest) => {
    setSelectedRequest(request);
    const data = await bidService.getBidsForRequest(request.id!);
    setBids((data as Bid[]) || []);
  };

  const handleAcceptBid = async (bid: Bid) => {
    if (!selectedRequest) return;
    try {
      await bidService.updateBid(bid.id, { status: 'accepted' });
      await designService.updateRequest(selectedRequest.id, { status: 'accepted' });
      // Reject others
      const others = bids.filter(b => b.id !== bid.id);
      await Promise.all(others.map(b => bidService.updateBid(b.id, { status: 'rejected' })));
      
      await loadRequests();
      await loadBids(selectedRequest);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCompleteProject = async (bid: Bid) => {
    if (!selectedRequest) return;
    try {
      await bidService.updateBid(bid.id, { status: 'completed' });
      await designService.updateRequest(selectedRequest.id, { status: 'completed' });
      setShowReviewModal(bid);
      await loadRequests();
      setSelectedRequest(null);
    } catch (err) {
      console.error(err);
    }
  };

  const openPortfolio = async (tailorId: string) => {
    const profile = await userService.getUser(tailorId);
    if (profile) {
      setViewingPortfolio(profile as UserProfile);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center py-32">
       <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-12 h-12 border-2 border-[#C5A059] border-t-transparent rounded-full shadow-[0_0_20px_rgba(197,160,89,0.2)]" />
    </div>
  );

  return (
    <div className="space-y-16 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-12">
        <div className="space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059] block">Private Client Hub</span>
          <h1 className="text-6xl font-serif font-bold text-white tracking-tighter">Maison <span className="text-[#C5A059] italic text-4xl leading-none">de</span> {profile?.name || 'Mundo'}</h1>
        </div>
        <div className="flex gap-4">
          <div className="flex border border-white/10 p-1 rounded-sm bg-[#0A1428]">
             {([
               { id: 'commissions', label: 'Commissions' },
               { id: 'measurements', label: 'Measurements' }
             ] as const).map(tab => (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id)}
                 className={`px-6 py-2 text-[10px] uppercase font-bold tracking-widest transition-all ${
                   activeTab === tab.id ? 'bg-[#C5A059] text-[#050B18]' : 'text-white/40 hover:text-white'
                 }`}
               >
                 {tab.label}
               </button>
             ))}
          </div>
          <div className="bg-[#0A1428] p-6 rounded-sm border border-white/5 flex items-center gap-6 shadow-2xl">
             <div className="bg-[#C5A059]/10 text-[#C5A059] p-3 rounded-full border border-[#C5A059]/20"><Gavel size={24} /></div>
             <div>
                <span className="block text-3xl font-serif font-bold text-white leading-none">{requests.length}</span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30">Active Commissions</span>
             </div>
          </div>
        </div>
      </div>

      {activeTab === 'measurements' ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <MeasurementForm initialData={profile?.measurements} onSave={() => userService.getUser(user?.uid || '')} />
        </motion.div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Requests List */}
        <div className="lg:col-span-4 space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-[#0A1428] border border-white/5 rounded-sm">
              <span className="block text-[7px] uppercase font-bold text-white/20 tracking-widest mb-1">Total Proposals</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-serif font-bold text-[#C5A059]">{stats.totalBids}</span>
                <span className="text-[8px] uppercase font-bold text-white/20">Received</span>
              </div>
            </div>
            <div className="p-4 bg-[#0A1428] border border-white/5 rounded-sm">
              <span className="block text-[7px] uppercase font-bold text-white/20 tracking-widest mb-1">Average Valuation</span>
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-serif font-bold text-[#C5A059]">₦</span>
                <span className="text-xl font-serif font-bold text-[#C5A059]">{(Math.round(stats.avgAmount)).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 flex items-center gap-3 pt-4">
            <span className="w-8 h-[1px] bg-white/10" /> Your Designs
          </h2>
          
          {/* Style DNA & Engagement Section */}
          <div className="grid gap-8">
            <div className="bg-[#0A1428] p-8 rounded-sm border border-white/5 space-y-6">
              <div className="flex justify-between items-center">
                 <span className="text-[8px] uppercase font-bold tracking-[0.3em] text-[#C5A059]">Style Profile Analysis</span>
                 <div className="flex gap-2">
                    <Palette size={12} className="text-[#C5A059]/40" />
                 </div>
              </div>
              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={50}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                    { subject: 'Avant-garde', A: 120, fullMark: 150 },
                    { subject: 'Traditional', A: 98, fullMark: 150 },
                    { subject: 'Structural', A: 86, fullMark: 150 },
                    { subject: 'Fluid', A: 99, fullMark: 150 },
                    { subject: 'Heritage', A: 85, fullMark: 150 },
                    { subject: 'Minimalist', A: 110, fullMark: 150 },
                  ]}>
                    <PolarGrid stroke="rgba(197, 160, 89, 0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255, 255, 255, 0.2)', fontSize: 7, fontWeight: 'bold' }} />
                    <Radar 
                      name="User" 
                      dataKey="A" 
                      stroke="#C5A059" 
                      strokeWidth={1}
                      fill="#C5A059" 
                      fillOpacity={0.2} 
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-[#0A1428] p-8 rounded-sm border border-white/5 space-y-6">
              <div className="flex justify-between items-center">
                 <span className="text-[8px] uppercase font-bold tracking-[0.3em] text-[#C5A059]">Creative Interaction History</span>
                 <span className="text-[7px] text-white/20 uppercase font-bold font-mono">Archive sync</span>
              </div>
              <div className="h-[140px] w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={50}>
                   <AreaChart data={[
                      { day: '01', val: 40 }, { day: '05', val: 30 }, { day: '10', val: 65 },
                      { day: '15', val: 45 }, { day: '20', val: 80 }, { day: '25', val: 75 },
                      { day: '30', val: 95 }
                   ]}>
                      <defs>
                        <linearGradient id="engrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#C5A059" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="val" stroke="#C5A059" strokeWidth={1} fillOpacity={1} fill="url(#engrad)" />
                   </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-between text-[7px] uppercase font-bold text-white/10 tracking-[0.4em]">
                 <span>30-Day Activity cycle</span>
                 <span className="text-[#C5A059]/40">+12% Engagement</span>
              </div>
            </div>
          </div>

          {/* Profile Card */}
          <div className="bg-gradient-to-br from-[#C5A059]/10 to-transparent p-8 rounded-sm border border-[#C5A059]/20 space-y-6">
             <div className="flex items-center gap-3">
                <ShieldCheck size={16} className="text-[#C5A059]" />
                <span className="text-[9px] uppercase font-bold tracking-[0.5em] text-white/60">Digital Profile Identity</span>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <span className="text-[7px] text-white/20 uppercase font-bold">Status</span>
                   <span className="block text-xl font-serif text-[#C5A059] font-bold">Verified</span>
                </div>
                <div className="space-y-1">
                   <span className="text-[7px] text-white/20 uppercase font-bold">Priority</span>
                   <span className="block text-xl font-serif text-[#C5A059] font-bold">Master</span>
                </div>
             </div>
             <div className="pt-4 border-t border-white/5">
                <div className="flex items-center justify-between">
                   <span className="text-[8px] text-white/10 uppercase tracking-widest font-bold">Maison Tier</span>
                   <span className="text-[9px] text-white/40 uppercase font-serif italic">Elite Collective</span>
                </div>
             </div>
          </div>

          {requests.length === 0 ? (
            <div className="bg-[#0A1428] p-12 border border-dashed border-white/10 rounded-sm text-center opacity-40">
              <p className="text-white italic text-sm">Atelier empty.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {requests.map(req => (
                <motion.div 
                   key={req.id}
                   whileHover={{ x: 5 }}
                   onClick={() => loadBids(req)}
                   className={`p-5 bg-[#0A1428] border-l-4 rounded-sm shadow-xl cursor-pointer transition-all ${selectedRequest?.id === req.id ? 'border-[#C5A059] bg-gradient-to-r from-[#C5A059]/5 to-transparent' : 'border-transparent opacity-60 hover:opacity-100 hover:border-white/10'}`}
                >
                  <div className="flex gap-6">
                    <div className="w-20 h-24 shrink-0 rounded-sm overflow-hidden bg-[#050B18]">
                      <img src={req.selectedDesignUrl || req.fabricImageUrl} className="w-full h-full object-cover" alt="Design" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                         <span className={req.status === 'bidding' ? 'text-[#C5A059]' : 'text-green-500/60'}>
                            <Clock size={14} />
                         </span>
                         <span className="text-[8px] uppercase font-bold opacity-30 tracking-widest">{req.createdAt.toDate().toLocaleDateString()}</span>
                      </div>
                      <h4 className="text-base font-serif italic text-white/90 mt-3 truncate">{req.description || 'Custom Bespoke Selection'}</h4>
                      <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/20 mt-2 flex items-center gap-2"><MapPin size={10} className="text-[#C5A059]" /> {req.city}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Selected View */}
        <div className="lg:col-span-8">
           {selectedRequest ? (
             <motion.div 
               initial={{ opacity: 0, scale: 0.98 }}
               animate={{ opacity: 1, scale: 1 }}
               key={selectedRequest.id}
               className="bg-[#0A1428] p-12 rounded-sm shadow-2xl border border-white/5 relative"
             >
                <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none">
                   <Sparkles size={120} />
                </div>

                <div className="flex justify-between items-start mb-12 border-b border-white/5 pb-8">
                   <div className="space-y-3">
                     <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-[#C5A059]">Commission Timeline</span>
                     <h2 className="text-4xl font-serif font-bold text-white tracking-tight">Design Status</h2>
                   </div>
                   <div className="px-6 py-2 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/40 text-[9px] uppercase font-bold tracking-[0.3em] rounded-sm">
                      {selectedRequest.status}
                   </div>
                </div>

                <div className="mb-16 bg-[#050B18]/50 p-10 rounded-sm border border-white/5">
                   <ProjectTimeline status={selectedRequest.status} />
                </div>

                <div className="grid md:grid-cols-2 gap-12 mb-16">
                   <div className="space-y-6">
                      <span className="text-[9px] uppercase font-bold tracking-[0.4em] text-white/20 block border-l-2 border-[#C5A059] pl-4">Selected Silhouette</span>
                      <div className="rounded-sm overflow-hidden border border-white/10 group grayscale-[20%] hover:grayscale-0 transition-all duration-1000 shadow-2xl">
                         <img src={selectedRequest.selectedDesignUrl} className="w-full aspect-[4/5] object-cover scale-110 transition-transform duration-[3000ms] group-hover:scale-100" alt="Selected" referrerPolicy="no-referrer" loading="lazy" />
                      </div>
                   </div>
                   <div className="space-y-8">
                      <div className="space-y-6">
                        <span className="text-[9px] uppercase font-bold tracking-[0.4em] text-white/20 block border-l-2 border-white/10 pl-4">Fabric DNA</span>
                        <div className="aspect-video rounded-sm overflow-hidden border border-white/10 shadow-lg">
                           <img src={selectedRequest.fabricImageUrl} className="w-full h-full object-cover opacity-60 scale-110 group-hover:scale-100 group-hover:opacity-100 transition-all duration-[3000ms]" alt="Fabric" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <div className="p-8 bg-[#050B18]/50 rounded-sm border border-white/5 italic font-light text-white/50 leading-relaxed text-sm">
                        "{selectedRequest.description}"
                      </div>

                      {selectedRequest.technicalSpecs && (
                        <div className="grid grid-cols-2 gap-4">
                           <div className="p-4 bg-[#C5A059]/5 border border-[#C5A059]/10 rounded-sm">
                             <span className="block text-[7px] uppercase font-bold text-white/20 mb-1">Drape Pattern</span>
                             <span className="text-[#C5A059] text-[10px] font-bold italic">{selectedRequest.technicalSpecs.drape}</span>
                           </div>
                           <div className="p-4 bg-[#C5A059]/5 border border-[#C5A059]/10 rounded-sm">
                             <span className="block text-[7px] uppercase font-bold text-white/20 mb-1">Complexity Matrix</span>
                             <span className="text-[#C5A059] text-[10px] font-bold italic">{selectedRequest.technicalSpecs.complexity}</span>
                           </div>
                        </div>
                      )}
                   </div>
                </div>

                <div className="space-y-10">
                  <div className="flex items-center gap-6">
                    <h3 className="text-xs uppercase tracking-[0.5em] font-bold text-[#C5A059] whitespace-nowrap">Artisan Proposals</h3>
                    <div className="h-[1px] bg-white/10 w-full" />
                    <span className="text-[10px] font-bold text-white/20">{bids.length}</span>
                  </div>
                  
                  {bids.length === 0 ? (
                    <div className="p-16 text-center border border-dashed border-white/10 rounded-sm italic text-white/20 text-sm">
                      Awaiting master tailors in {selectedRequest.city} to proposal bids...
                    </div>
                  ) : (
                    <div className="grid gap-6">
                        {bids.map(bid => (
                          <div key={bid.id} className="flex flex-col gap-6 p-8 bg-[#050B18]/50 border border-white/5 hover:bg-[#050B18] hover:border-[#C5A059]/30 transition-all rounded-sm group overflow-hidden relative">
                             <div className="absolute top-0 right-0 p-2 opacity-5">
                                <Scissors size={40} />
                             </div>
                             
                             <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 z-10">
                                <div className="flex gap-6 items-center flex-1">
                                   <div className="w-16 h-16 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 flex items-center justify-center rounded-sm font-serif italic text-2xl shadow-inner">
                                      {bid.tailorName.charAt(0)}
                                   </div>
                                   <div className="space-y-1">
                                      <div className="flex items-center gap-4">
                                        <h5 className="font-serif italic font-bold text-white text-lg tracking-tight group-hover:text-[#C5A059] transition-colors">{bid.tailorName}</h5>
                                        <button 
                                          onClick={() => openPortfolio(bid.tailorId)}
                                          className="flex items-center gap-2 px-3 py-1 bg-[#C5A059]/10 text-[#C5A059] rounded-sm text-[8px] font-bold border border-[#C5A059]/20 hover:bg-[#C5A059] hover:text-[#050B18] transition-all uppercase tracking-widest"
                                        >
                                          <Eye size={10} /> View Archive
                                        </button>
                                      </div>
                                      <div className="flex items-center gap-6 text-[9px] uppercase font-bold tracking-[0.3em] text-white/30">
                                         <span>Ready: {bid.deliveryDate.toDate().toLocaleDateString()}</span>
                                         <span className="text-[#C5A059]">₦{bid.amount.toLocaleString()}</span>
                                      </div>
                                   </div>
                                </div>
 
                                <div className="flex items-center gap-4">
                                   <button
                                     onClick={() => setActiveBid(activeBid?.id === bid.id ? null : bid)}
                                     className={`px-6 py-2 border border-white/10 text-[9px] uppercase font-bold tracking-widest transition-all flex items-center gap-2 ${activeBid?.id === bid.id ? 'bg-[#C5A059] text-[#050B18]' : 'text-white/40 hover:text-white hover:border-white'}`}
                                   >
                                     Negotiate <MessageSquare size={12} />
                                   </button>
                                   
                                   {selectedRequest.status === 'bidding' && (
                                     <button 
                                       onClick={() => handleAcceptBid(bid)}
                                       className="px-8 py-3 bg-[#C5A059] text-[#050B18] text-[9px] uppercase font-bold tracking-widest hover:bg-white transition-all shadow-xl"
                                     >
                                       Seal Pact
                                     </button>
                                   )}
 
                                   {(selectedRequest.status === 'accepted' || selectedRequest.status === 'in-production' || selectedRequest.status === 'shipped') && bid.status === 'accepted' && (
                                     <div className="flex gap-4">
                                       <MagneticEffect strength={0.3}>
                                         <button 
                                           onClick={() => setShowDigitalPassport(selectedRequest)}
                                           className="px-6 py-3 bg-white/5 border border-white/10 text-white text-[9px] uppercase font-bold tracking-widest hover:bg-[#C5A059] hover:text-[#050B18] hover:border-[#C5A059] transition-all flex items-center gap-2"
                                         >
                                           <ShieldCheck size={14} /> Digital Passport
                                         </button>
                                       </MagneticEffect>
                                       <MagneticEffect strength={0.4}>
                                         <button 
                                           onClick={() => handleCompleteProject(bid)}
                                           className="px-8 py-3 bg-white text-[#050B18] text-[9px] uppercase font-bold tracking-widest hover:bg-[#C5A059] transition-all shadow-xl"
                                         >
                                           Complete Transfer
                                         </button>
                                       </MagneticEffect>
                                     </div>
                                   )}
                                </div>
                             </div>
 
                             <div className="bg-[#050B18] p-6 rounded-xs border border-white/[0.02]">
                                <p className="text-[10px] text-white/60 italic leading-relaxed line-clamp-2">"{bid.message}"</p>
                             </div>
 
                             <AnimatePresence>
                                {activeBid?.id === bid.id && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <DiscussionThread 
                                      bid={bid} 
                                      onCommentAdded={() => loadBids(selectedRequest)} 
                                    />
                                  </motion.div>
                                )}
                             </AnimatePresence>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
             </motion.div>
           ) : (
             <div className="h-[600px] flex flex-col items-center justify-center space-y-8 text-center opacity-10 bg-[#0A1428]/20 rounded-sm border border-dashed border-white/5">
                <ExternalLink size={100} />
                <div className="space-y-2">
                  <p className="italic font-serif text-3xl">Atelier Dormant.</p>
                  <p className="text-[10px] uppercase tracking-[0.5em]">Select a design to begin review</p>
                </div>
             </div>
           )}
          </div>
        </div>
      )}

      <AnimatePresence>
        {viewingPortfolio && (
          <ArtisanPortfolioView 
            profile={viewingPortfolio} 
            onClose={() => setViewingPortfolio(null)} 
          />
        )}
        {showReviewModal && (
          <ReviewModal 
            tailorId={showReviewModal.tailorId}
            tailorName={showReviewModal.tailorName}
            onClose={() => setShowReviewModal(null)}
            onSubmitted={() => loadRequests()}
          />
        )}
        {showDigitalPassport && (
           <>
              <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="fixed inset-0 bg-[#050B18]/95 backdrop-blur-3xl z-[150]"
                 onClick={() => setShowDigitalPassport(null)}
              />
              <motion.div 
                 initial={{ y: 50, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 exit={{ y: 50, opacity: 0 }}
                 className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-[#0A1428] z-[160] border border-white/10 shadow-[0_0_150px_rgba(0,0,0,1)] overflow-hidden"
              >
                  {/* Top Close Button for visibility */}
                  <button 
                  onClick={() => setShowDigitalPassport(null)}
                  className="absolute top-8 right-8 z-[170] flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-[#C5A059] text-white hover:text-[#050B18] border border-white/10 hover:border-[#C5A059] rounded-sm transition-all group"
                >
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Exit</span>
                  <X size={18} className="group-hover:rotate-90 transition-transform duration-500" />
                </button>

                 <div className="grid md:grid-cols-2">
                    <div className="relative aspect-[3/4] md:aspect-auto">
                       <img src={showDigitalPassport.selectedDesignUrl} className="w-full h-full object-cover" alt="Passport" referrerPolicy="no-referrer" />
                       <div className="absolute inset-0 bg-gradient-to-t from-[#0A1428] via-transparent to-transparent" />
                       <div className="absolute top-12 left-12 flex flex-col gap-1 items-start">
                          <span className="bg-[#C5A059] text-[#050B18] px-4 py-1 text-[8px] font-bold uppercase tracking-[0.3em]">Authenticity Token</span>
                          <span className="text-[10px] text-white/40 uppercase font-mono tracking-widest bg-black/40 px-3 backdrop-blur-md">#{showDigitalPassport.id.substring(0, 16)}</span>
                       </div>
                    </div>
                    <div className="p-16 space-y-12">
                       <div className="space-y-4">
                          <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-[#C5A059]">Provenance Report</span>
                          <h3 className="text-5xl font-serif italic text-white font-bold leading-tight">Digital Passport.</h3>
                       </div>

                       <div className="space-y-8">
                          <div className="flex items-start gap-6 border-b border-white/5 pb-8">
                             <div className="bg-[#C5A059]/10 p-3 text-[#C5A059] rounded-sm"><Infinity size={24} /></div>
                             <div>
                                <span className="block text-[8px] uppercase font-bold tracking-widest opacity-30 mb-2">Design Collective Origin</span>
                                <p className="text-base md:text-lg font-light text-white/70 italic leading-relaxed">Curated via Maison Design Atelier on {showDigitalPassport.createdAt.toDate().toLocaleDateString()}. Composition verified at {showDigitalPassport.technicalSpecs?.complexity || 'High'}.</p>
                             </div>
                          </div>
                          <div className="flex items-start gap-6 border-b border-white/5 pb-8">
                             <div className="bg-[#C5A059]/10 p-3 text-[#C5A059] rounded-sm"><Package size={24} /></div>
                             <div>
                                <span className="block text-[8px] uppercase font-bold tracking-widest opacity-30 mb-2">Textile Custody</span>
                                <p className="text-base md:text-lg font-light text-white/70 italic leading-relaxed">Sourced directly from {showDigitalPassport.fabricOrigin || 'Regional Artisans'}. Authentic {showDigitalPassport.fabricCategory || 'Premium Material'} weave DNA.</p>
                             </div>
                          </div>
                          <div className="flex items-start gap-6">
                             <div className="bg-[#C5A059]/10 p-3 text-[#C5A059] rounded-sm"><ShieldCheck size={24} /></div>
                             <div>
                                <span className="block text-[8px] uppercase font-bold tracking-widest opacity-30 mb-2">Artisan Protocol</span>
                                <p className="text-base md:text-lg font-light text-white/70 italic leading-relaxed">Produced by Master Artisan {profile?.name}. Quality inspection passed. Lifetime digital certificate issued.</p>
                             </div>
                          </div>
                       </div>

                       <button 
                         onClick={() => setShowDigitalPassport(null)}
                         className="w-full py-5 bg-[#C5A059] text-[#050B18] text-[10px] uppercase font-bold tracking-[0.4em] hover:bg-white transition-all shadow-2xl"
                       >
                         Close Passport
                       </button>
                    </div>
                 </div>
              </motion.div>
           </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CustomerDashboard;
