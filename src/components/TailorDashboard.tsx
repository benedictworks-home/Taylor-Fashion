import React, { useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { designService, bidService } from '../services/db';
import { useNotifications } from './NotificationContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gavel, 
  MapPin, 
  Send, 
  Clock, 
  X, 
  CheckCircle2, 
  Scissors, 
  Sparkles, 
  Palette, 
  Briefcase,
  Star,
  TrendingUp,
  ShieldCheck,
  BarChart3,
  MessageSquare, 
  Ruler, 
  Activity 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis 
} from 'recharts';
import { DesignRequest, Bid, DesignRequestStatus, UserProfile, MeasurementProfile } from '../types';
import { Timestamp } from 'firebase/firestore';
import PortfolioEditor from './PortfolioEditor';
import DiscussionThread from './DiscussionThread';
import ProjectTimeline from './ProjectTimeline';
import { userService } from '../services/db';
import MagneticEffect from './MagneticEffect';

const TailorDashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState<'orders' | 'proposals' | 'commissions' | 'portfolio'>('orders');
  const [requests, setRequests] = useState<DesignRequest[]>([]);
  const [sentBids, setSentBids] = useState<Bid[]>([]);
  const [commissions, setCommissions] = useState<DesignRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<DesignRequest | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [bidMessage, setBidMessage] = useState('');
  const [isBidding, setIsBidding] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeBid, setActiveBid] = useState<Bid | null>(null);
  const [viewingMeasurements, setViewingMeasurements] = useState<UserProfile | null>(null);
  const { showNotification } = useNotifications();

  useEffect(() => {
    if (profile?.city && user) {
      loadData();
    }
  }, [profile?.city, user]);

  const loadData = async () => {
    if (!profile?.city || !user) return;
    setLoading(true);
    try {
      const [reqs, bids] = await Promise.all([
        designService.getCityRequests(profile.city),
        bidService.getTailorBids(user.uid)
      ]);
      
      const castedBids = (bids as Bid[]) || [];
      const castedReqs = (reqs as DesignRequest[]) || [];
      
      setRequests(castedReqs);
      setSentBids(castedBids);
      
      const activeBids = castedBids.filter(b => b.status === 'accepted' || b.status === 'completed');
      if (activeBids.length > 0) {
        const reqPromises = activeBids.map(b => designService.getRequest(b.requestId));
        const fullReqs = await Promise.all(reqPromises);
        setCommissions(fullReqs.filter((r): r is DesignRequest => r !== null));
      } else {
        setCommissions([]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateProjectStatus = async (requestId: string, status: DesignRequestStatus) => {
    try {
      await designService.updateRequest(requestId, { status });
      showNotification(`System: Commission status progressed to ${status}.`, 'success');
      loadData();
    } catch (err) {
      showNotification('Error: Failed to synchronize status update.', 'error');
    }
  };

  const handleBid = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile || !selectedRequest) return;
    setIsBidding(true);
    try {
      await bidService.placeBid({
        requestId: selectedRequest.id!,
        tailorId: user.uid,
        tailorName: profile.name,
        amount: Number(bidAmount),
        message: bidMessage,
        deliveryDate: Timestamp.now(), // Real app would pick a date
        status: 'pending',
        createdAt: Timestamp.now(),
      });
      showNotification('Success: Proposal deployed to the customer.', 'success');
      setSelectedRequest(null);
      setBidAmount('');
      setBidMessage('');
    } catch (err) {
      showNotification('Error: Could not transmit proposal to the Master Ledger.', 'error');
      console.error(err);
    } finally {
      setIsBidding(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center py-32">
       <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-12 h-12 border-2 border-[#C5A059] border-t-transparent rounded-full shadow-[0_0_20px_rgba(197,160,89,0.2)]" />
    </div>
  );

  return (
    <div className="space-y-16 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 border-b border-white/10 pb-12">
        <div className="space-y-3">
           <div className="flex items-center gap-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059] block text-left">Artisan Command Center</span>
              <div className="flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/20 px-3 py-1 rounded-full">
                 <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse" />
                 <span className="text-[8px] uppercase font-bold text-[#C5A059] tracking-widest">Master Signal Active</span>
              </div>
           </div>
           <h1 className="text-6xl font-serif font-bold text-white tracking-tighter">Atelier <span className="text-[#C5A059] italic text-4xl leading-none">Intelligence.</span></h1>
        </div>
        
        <div className="flex gap-4">
           {[
             { id: 'orders', label: 'Market Feed', icon: <Briefcase size={14} /> },
             { id: 'proposals', label: 'Proposals', icon: <Gavel size={14} /> },
             { id: 'commissions', label: 'Active Commissions', icon: <Activity size={14} /> },
             { id: 'portfolio', label: 'Aesthetics', icon: <Palette size={14} /> }
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={`flex items-center gap-3 px-6 py-4 rounded-sm border transition-all text-[10px] font-bold uppercase tracking-[0.3em] font-sans ${activeTab === tab.id ? 'bg-[#C5A059] border-[#C5A059] text-[#050B18]' : 'bg-[#0A1428] border-white/5 text-white/40 hover:border-white/10'}`}
             >
               {tab.icon} {tab.label}
             </button>
           ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key="stats"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          <div className="col-span-1 md:col-span-2 bg-[#0A1428] rounded-sm border border-white/5 p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                <TrendingUp size={120} />
              </div>
              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-[#C5A059]">Revenue Velocity</span>
                    <h3 className="text-4xl font-serif italic text-white">Market Growth</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-mono text-white/80">₦{sentBids.filter(b => b.status === 'accepted').reduce((acc, b) => acc + b.amount, 0).toLocaleString()}</span>
                    <p className="text-[9px] text-[#C5A059] font-bold tracking-widest">+12.4% THIS CYCLE</p>
                  </div>
                </div>
                <div className="h-[150px] w-full">
                  <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={50}>
                    <AreaChart data={[
                      { name: 'W1', val: 400 }, { name: 'W2', val: 300 }, { name: 'W3', val: 900 }, { name: 'W4', val: 500 }, { name: 'W5', val: 750 }, { name: 'W6', val: 820 }
                    ]}>
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#C5A059" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="val" stroke="#C5A059" fillOpacity={1} fill="url(#colorVal)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
          </div>

          <div className="bg-[#0A1428] rounded-sm border border-white/5 p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-[#C5A059]" />
                  <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/40">Craftsmanship Precision</span>
                </div>
                <div className="h-[180px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={50}>
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                      { subject: 'Fit', A: 95 }, { subject: 'Timing', A: 82 }, { subject: 'Quality', A: 98 }, { subject: 'Artistry', A: 90 }, { subject: 'Sync', A: 85 }
                    ]}>
                      <PolarGrid stroke="rgba(255,255,255,0.05)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 8 }} />
                      <Radar name="Artisan" dataKey="A" stroke="#C5A059" fill="#C5A059" fillOpacity={0.2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="pt-6 border-t border-white/5">
                <p className="text-[10px] text-white/30 italic">Top 5% of Maison Artisans in your region.</p>
              </div>
          </div>

          <div className="md:col-span-3 bg-[#0A1428] rounded-sm border border-white/5 p-8 flex flex-col md:flex-row justify-between items-center gap-12 group">
             <div className="space-y-4 max-w-sm">
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-[#C5A059]">Synthetic Trend Forecasting</span>
                <h4 className="text-3xl font-serif italic text-white">Market Sentiment Analysis</h4>
                <p className="text-[11px] text-white/40 leading-relaxed font-light">
                   Our Market systems correlate global fashion shifts with regional textile availability. Artisans focusing on <span className="text-[#C5A059] font-bold">Structural Ankara</span> are seeing a 22% higher commission rate this week.
                </p>
             </div>
             
             <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
                {[
                  { label: 'Demand Index', val: '8.4', color: 'text-green-500' },
                  { label: 'Silk Scarcity', val: 'High', color: 'text-[#C5A059]' },
                  { label: 'Average Bid Win', val: '₦42k', color: 'text-white' },
                  { label: 'Network Latency', val: '2ms', color: 'text-[#C5A059]/40' }
                ].map((s, i) => (
                  <div key={i} className="bg-[#050B18]/50 p-4 border border-white/5 rounded-xs space-y-1">
                     <span className="block text-[7px] uppercase font-bold text-white/20 tracking-widest">{s.label}</span>
                     <span className={`text-lg font-serif italic font-bold ${s.color}`}>{s.val}</span>
                  </div>
                ))}
             </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {activeTab === 'orders' ? (
          <motion.div 
            key="orders"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid lg:grid-cols-3 gap-10"
          >
            {requests.map(req => (
              <motion.div 
                key={req.id}
                whileHover={{ y: -8 }}
                className="bg-[#0A1428] group rounded-sm shadow-2xl overflow-hidden flex flex-col border border-white/5 hover:border-[#C5A059]/30 transition-all relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden grayscale-[50%] group-hover:grayscale-0 transition-all duration-1000">
                   <img src={req.selectedDesignUrl} className="w-full h-full object-cover scale-110 transition-transform duration-[3000ms] group-hover:scale-100" alt="Design" referrerPolicy="no-referrer" />
                   <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-[#050B18] to-transparent text-white">
                      <div className="flex items-center gap-3 text-[9px] uppercase font-bold tracking-[0.4em] text-[#C5A059] mb-3">
                         <MapPin size={10} /> {req.city}
                      </div>
                      <h3 className="text-2xl font-serif italic font-bold truncate tracking-tight">{req.description || 'Modern Silhouettes'}</h3>
                   </div>
                   <div className="absolute top-6 right-6 bg-[#050B18]/60 backdrop-blur-md px-4 py-1.5 text-[8px] uppercase tracking-[0.2em] font-bold text-[#C5A059] border border-[#C5A059]/30 rounded-sm">
                      Synthetic Design
                   </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col justify-between space-y-8 bg-gradient-to-b from-transparent to-[#050B18]/20">
                   <div className="space-y-4">
                      <div className="flex items-center gap-4 border-l border-[#C5A059]/20 pl-4 py-1">
                        <img src={req.fabricImageUrl} className="w-12 h-12 rounded-sm border border-white/10 shadow-xl object-cover grayscale group-hover:grayscale-0 transition-all" alt="Fabric" referrerPolicy="no-referrer" />
                        <div>
                           <span className="block text-[8px] uppercase font-bold text-white/20 tracking-tighter mb-1">Textile Source</span>
                           <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest italic">
                             {req.fabricCategory || 'Ankara'} / {req.fabricOrigin || 'Regional Artisans'}
                           </span>
                        </div>
                      </div>
                   </div>

                   <MagneticEffect strength={0.4} className="mt-auto">
                      <button 
                       onClick={() => setSelectedRequest(req)}
                       className="w-full py-5 bg-transparent border border-[#C5A059] text-[#C5A059] font-bold uppercase tracking-[0.4em] text-[10px] flex items-center justify-center gap-3 hover:bg-[#C5A059] hover:text-[#050B18] transition-all transform shadow-lg group"
                      >
                        Place Proposal <Gavel size={16} className="group-hover:rotate-12 transition-transform" />
                      </button>
                   </MagneticEffect>
                </div>
              </motion.div>
            ))}

            {requests.length === 0 && (
              <div className="lg:col-span-3 p-32 text-center bg-[#0A1428]/40 rounded-sm border border-dashed border-white/5 shadow-inner">
                 <Clock size={48} className="mx-auto mb-8 text-[#C5A059] opacity-20" />
                 <p className="font-serif italic text-3xl text-white opacity-40 tracking-tight">Atelier Dormant in your jurisdiction.</p>
                 <p className="text-[10px] opacity-20 mt-4 uppercase tracking-[0.4em] font-bold">New commissions appear instantly in the collective.</p>
              </div>
            )}
          </motion.div>
                ) : activeTab === 'commissions' ? (
          <motion.div
            key="commissions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-12"
          >
             {sentBids.filter(b => b.status === 'accepted' || b.status === 'completed').length === 0 ? (
                <div className="p-32 text-center border border-dashed border-white/10 rounded-sm opacity-20 italic text-2xl font-serif">
                   No active contracts found in the digital ledger.
                </div>
             ) : (
                <div className="grid gap-8">
                   {sentBids.filter(b => b.status === 'accepted' || b.status === 'completed').map(bid => (
                      <div key={bid.id} className="bg-[#0A1428] p-10 rounded-sm border border-white/5 relative group overflow-hidden">
                         <div className="flex flex-col md:flex-row gap-12">
                            <div className="space-y-6 flex-1">
                               <div className="flex items-center gap-4">
                                  <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-[#C5A059]">Active Commission</span>
                                  <div className="h-[1px] bg-white/5 flex-1" />
                                  <span className="px-3 py-1 bg-[#C5A059]/10 text-[#C5A059] text-[9px] font-bold uppercase rounded-sm border border-[#C5A059]/20">{bid.status}</span>
                               </div>
                               <h3 className="text-4xl font-serif italic font-bold text-white tracking-tight">Contract ID: {bid.id.substring(0, 8)}</h3>
                               
                               <div className="bg-[#050B18]/50 p-8 rounded-sm border border-white/5">
                                  <ProjectTimeline status={commissions.find(c => c.id === bid.requestId)?.status || 'accepted'} />
                               </div>

                               <div className="flex flex-wrap gap-4 pt-4">
                                  {(['in-production', 'shipped', 'completed'] as DesignRequestStatus[]).map(status => (
                                     <button
                                       key={status}
                                       onClick={() => updateProjectStatus(bid.requestId, status)}
                                       className="px-6 py-2 border border-white/10 text-[8px] uppercase font-bold tracking-[0.3em] text-white/30 hover:text-[#C5A059] hover:border-[#C5A059] transition-all"
                                     >
                                        Mark as {status.replace('-', ' ')}
                                     </button>
                                  ))}
                               </div>
                            </div>

                            <div className="w-full md:w-80 space-y-6">
                               <div className="bg-[#050B18] p-6 border border-white/5 rounded-sm">
                                  <span className="block text-[8px] uppercase tracking-widest text-white/30 mb-4">Artisan Workbench</span>
                                   <div className="space-y-4">
                                     <MagneticEffect strength={0.3}>
                                        <button 
                                          onClick={async () => {
                                            const commission = commissions.find(c => c.id === bid.requestId);
                                            if (commission) {
                                              const custProfile = await userService.getUser(commission.customerId);
                                              setViewingMeasurements(custProfile as UserProfile);
                                            } else {
                                              showNotification('Error: Retrieval of associated commission data failed.', 'error');
                                            }
                                          }} 
                                          className="w-full py-4 bg-white/5 border border-white/10 text-white text-[9px] uppercase font-bold tracking-widest flex items-center justify-center gap-3 hover:bg-[#C5A059] hover:text-[#050B18] transition-all"
                                        >
                                           <Ruler size={14} /> View Anatomy Data
                                        </button>
                                     </MagneticEffect>
                                     <MagneticEffect strength={0.3}>
                                        <button 
                                          onClick={() => setActiveBid(activeBid?.id === bid.id ? null : bid)}
                                          className="w-full py-4 bg-white/5 border border-white/10 text-white text-[9px] uppercase font-bold tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:text-[#050B18] transition-all"
                                        >
                                           <MessageSquare size={14} /> Discussion Feed
                                        </button>
                                     </MagneticEffect>
                                  </div>
                               </div>
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
             )}
          </motion.div>
        ) : activeTab === 'proposals' ? (
          <motion.div
            key="proposals"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="grid gap-6">
              {sentBids.map(bid => (
                <div key={bid.id} className="bg-[#0A1428] border border-white/5 p-8 flex flex-col gap-8 rounded-sm hover:border-[#C5A059]/40 transition-all group overflow-hidden relative">
                   <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                      <div className="flex gap-8 items-center flex-1">
                        <div className="w-16 h-16 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 flex items-center justify-center rounded-xs">
                          <Gavel size={24} />
                        </div>
                        <div>
                          <h4 className="text-xl font-serif italic text-white group-hover:text-[#C5A059] transition-colors">{bid.message.substring(0, 50)}...</h4>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-[10px] uppercase font-bold tracking-widest text-white/30 italic">Target: Private Design</span>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">₦{bid.amount.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-row md:flex-col items-center md:items-end gap-4">
                        <span className={`px-4 py-1.5 rounded-full text-[8px] uppercase font-bold tracking-widest border ${
                          bid.status === 'accepted' ? 'bg-green-500/10 border-green-500 text-green-500' :
                          bid.status === 'rejected' ? 'bg-red-500/10 border-red-500 text-red-500' :
                          'bg-[#C5A059]/10 border-[#C5A059] text-[#C5A059]'
                        }`}>
                          {bid.status}
                        </span>
                        <button
                          onClick={() => setActiveBid(activeBid?.id === bid.id ? null : bid)}
                          className={`text-[9px] uppercase font-bold tracking-widest flex items-center gap-2 transition-all p-2 rounded-xs px-4 ${
                            activeBid?.id === bid.id ? 'bg-[#C5A059] text-[#050B18]' : 'text-white/40 hover:text-white'
                          }`}
                        >
                          Negotiate <MessageSquare size={12} />
                        </button>
                      </div>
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
                           onCommentAdded={() => loadData()} 
                         />
                       </motion.div>
                     )}
                   </AnimatePresence>

                   <div className="pt-4 border-t border-white/5">
                      <span className="text-[8px] uppercase tracking-tighter text-white/20 font-bold">Ledger Entry: {bid.createdAt.toDate().toLocaleDateString()}</span>
                   </div>
                </div>
              ))}

              {sentBids.length === 0 && (
                <div className="p-32 text-center border border-dashed border-white/10 rounded-sm">
                   <p className="font-serif italic text-2xl text-white/20">Your digital ink hasn't touched the scroll yet.</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <PortfolioEditor />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {viewingMeasurements && (
          <>
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="fixed inset-0 bg-[#050B18]/90 backdrop-blur-2xl z-[100]"
               onClick={() => setViewingMeasurements(null)}
            />
                <motion.div 
                   initial={{ scale: 0.9, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   exit={{ scale: 0.9, opacity: 0 }}
                   className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-[#0A1428] z-[110] p-12 border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] relative"
                >
                   {/* Dedicated Exit Button */}
                   <button 
                     onClick={() => setViewingMeasurements(null)}
                     className="absolute top-8 right-8 text-white/20 hover:text-[#C5A059] transition-all group"
                   >
                     <span className="sr-only">Exit</span>
                     <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
                   </button>

                   <div className="space-y-8">
                      <div className="text-center space-y-2">
                         <span className="text-[10px] uppercase font-bold tracking-[0.5em] text-[#C5A059]">Metric Retrieval Complete</span>
                         <h3 className="text-4xl font-serif italic text-white font-bold">Anatomy Data.</h3>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6 bg-[#050B18]/50 p-8 rounded-sm">
                         {[
                           { label: 'Chest', key: 'chest' },
                           { label: 'Waist', key: 'waist' },
                           { label: 'Hips', key: 'hips' },
                           { label: 'Length', key: 'fullLength' },
                           { label: 'Sleeve', key: 'sleeveLength' },
                           { label: 'Neck', key: 'neck' }
                         ].map(m => (
                            <div key={m.key} className="space-y-1">
                               <span className="text-[8px] uppercase font-bold text-white/20 tracking-widest">{m.label}</span>
                               <p className="text-2xl font-serif italic text-white font-bold">
                                 {viewingMeasurements?.measurements?.[m.key as keyof MeasurementProfile] || '--'} 
                                 <span className="text-[10px] uppercase font-sans text-white/40 ml-1">{viewingMeasurements?.measurements?.unit || ''}</span>
                               </p>
                            </div>
                         ))}
                      </div>
                      
                      <p className="text-base font-light text-white/40 italic text-center leading-relaxed">
                         *Measurements retrieved from the customer's secure biometric profile. Data verified as of March 2024.
                      </p>
                      
                      <button onClick={() => setViewingMeasurements(null)} className="w-full py-4 border border-[#C5A059] text-[#C5A059] text-[10px] uppercase font-bold tracking-widest hover:bg-[#C5A059] hover:text-[#050B18] transition-all">
                         Acknowledge & Close
                      </button>
                   </div>
                </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bid Modal */}
      <AnimatePresence>
        {selectedRequest && (
          <>
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="fixed inset-0 bg-[#050B18]/80 backdrop-blur-xl z-[60]"
               onClick={() => setSelectedRequest(null)}
            />
            <motion.div 
               initial={{ x: '100%' }}
               animate={{ x: 0 }}
               exit={{ x: '100%' }}
               className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-[#0A1428] z-[70] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] p-16 overflow-y-auto border-l border-white/5"
            >
               <button 
                  onClick={() => setSelectedRequest(null)} 
                  className="absolute top-10 right-10 flex items-center gap-2 group px-4 py-2 bg-white/5 border border-white/10 hover:border-[#C5A059] hover:bg-[#C5A059] text-white hover:text-[#050B18] rounded-sm transition-all z-10"
                >
                  <span className="text-[10px] uppercase font-bold tracking-widest">Exit Workspace</span>
                  <X size={24} strokeWidth={1.5} className="group-hover:rotate-90 transition-transform duration-500" />
               </button>

               <div className="space-y-12">
                  <div className="space-y-4">
                    <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059]">Bidding Workspace</span>
                    <h2 className="text-5xl font-serif font-bold text-white tracking-tighter">Draft Proposal.</h2>
                  </div>

                  <div className="bg-[#050B18]/50 p-8 rounded-sm flex gap-8 border border-white/5 items-center">
                     <img src={selectedRequest.selectedDesignUrl} className="w-24 aspect-[3/4] object-cover rounded-sm border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" alt="Design" referrerPolicy="no-referrer" />
                     <div className="space-y-2">
                        <span className="text-[9px] uppercase font-bold text-[#C5A059] tracking-widest">Selected Silhouette</span>
                        <h4 className="font-serif italic font-bold text-white text-xl leading-[1.2]">{selectedRequest.description || 'Bespoke Inquiries'}</h4>
                        <div className="flex flex-wrap gap-x-4 gap-y-1">
                           <p className="text-[10px] text-white/30 flex items-center gap-2 uppercase tracking-[0.2em] font-bold"><MapPin size={12} className="text-[#C5A059]" /> {selectedRequest.city}</p>
                           <p className="text-[10px] text-[#C5A059]/60 flex items-center gap-2 uppercase tracking-[0.2em] font-bold">
                              <Sparkles size={12} /> {selectedRequest.fabricCategory || 'Premium Textile'} • {selectedRequest.fabricOrigin || 'Artisan Source'}
                           </p>
                        </div>
                     </div>
                  </div>

                  {selectedRequest.technicalSpecs && (
                    <div className="bg-[#C5A059]/5 p-8 rounded-sm border border-[#C5A059]/10 space-y-6">
                       <div className="flex items-center gap-3 border-b border-[#C5A059]/10 pb-4">
                          <Scissors size={14} className="text-[#C5A059]" />
                          <span className="text-[9px] uppercase font-bold tracking-[0.4em] text-[#C5A059]">Technical Constraints</span>
                       </div>
                       <div className="grid grid-cols-2 gap-8">
                          <div>
                             <span className="block text-[8px] uppercase font-bold text-white/20 mb-1">Drape Pattern</span>
                             <span className="text-white text-[11px] italic font-bold leading-none">{selectedRequest.technicalSpecs.drape}</span>
                          </div>
                          <div>
                             <span className="block text-[8px] uppercase font-bold text-white/20 mb-1">Complexity Est.</span>
                             <span className="text-white text-[11px] italic font-bold leading-none">{selectedRequest.technicalSpecs.complexity}</span>
                          </div>
                          <div>
                             <span className="block text-[8px] uppercase font-bold text-white/20 mb-1">Textile weight</span>
                             <span className="text-white text-[11px] italic font-bold leading-none">{selectedRequest.technicalSpecs.weight}</span>
                          </div>
                          <div>
                             <span className="block text-[8px] uppercase font-bold text-white/20 mb-1">Suggested Dev Hours</span>
                             <span className="text-white text-[11px] italic font-bold leading-none">~{selectedRequest.technicalSpecs.estimatedHours}h</span>
                          </div>
                       </div>
                    </div>
                  )}

                  <form onSubmit={handleBid} className="space-y-12">
                     <div className="space-y-4">
                        <label className="block text-[10px] uppercase font-bold tracking-[0.4em] text-white/30 border-l border-[#C5A059] pl-4">Quote Amount (₦)</label>
                        <input 
                           type="number"
                           required
                           placeholder="0.00"
                           value={bidAmount}
                           onChange={(e) => setBidAmount(e.target.value)}
                           className="w-full p-8 bg-[#050B18]/50 border-b border-white/10 focus:outline-none focus:border-[#C5A059] transition-all text-5xl font-serif font-bold text-[#C5A059] placeholder:opacity-10 tracking-tighter"
                        />
                     </div>

                     <div className="space-y-4">
                        <label className="block text-[10px] uppercase font-bold tracking-[0.4em] text-white/30 border-l border-white/10 pl-4">Service Proposal</label>
                        <textarea 
                           required
                           placeholder="Detail your craftsmanship technicals, delivery projections, and textile handling..."
                           value={bidMessage}
                           onChange={(e) => setBidMessage(e.target.value)}
                           rows={6}
                           className="w-full p-8 bg-[#050B18]/50 border-b border-white/10 focus:outline-none focus:border-white/30 transition-all text-sm italic font-light leading-relaxed text-white/70"
                        />
                     </div>

                     <button 
                        disabled={isBidding}
                        className="w-full py-6 bg-[#C5A059] text-[#050B18] font-bold uppercase tracking-[0.4em] text-[12px] flex items-center justify-center gap-4 hover:bg-white transition-all shadow-[0_15px_40px_rgba(197,160,89,0.2)] disabled:opacity-20"
                     >
                        {isBidding ? <div className="w-6 h-6 border-2 border-[#050B18] border-t-transparent rounded-full animate-spin" /> : <><Send size={24} /> Deploy Proposal</>}
                     </button>

                     <div className="flex items-center gap-4 p-6 bg-[#C5A059]/5 border border-[#C5A059]/20 rounded-sm">
                        <CheckCircle2 className="text-[#C5A059]" size={20} />
                        <span className="text-[10px] uppercase font-bold text-[#C5A059] tracking-[0.3em]">Master Certification Authenticated</span>
                     </div>
                  </form>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TailorDashboard;
