import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { userService } from '../services/db';
import { useNotifications } from './NotificationContext';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Image as ImageIcon, Briefcase, Star, Save, Edit2, Upload } from 'lucide-react';
import { PortfolioItem } from '../types';

const PortfolioEditor: React.FC = () => {
  const { user, profile, refreshProfile } = useAuth();
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { showNotification } = useNotifications();
  const [newSkill, setNewSkill] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newOrigin, setNewOrigin] = useState('');

  if (!profile || profile.role !== 'tailor' || !user) return null;

  const handleUpdate = async (updates: any) => {
    setIsSaving(true);
    try {
      await userService.updateUser(user.uid, updates);
      await refreshProfile();
      showNotification('Artisan identity synchronized with the Master Collective.', 'success');
    } catch (err) {
      showNotification('Ledger synchronization failed.', 'error');
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const addSkill = () => {
    if (!newSkill.trim()) return;
    const skills = [...(profile.skills || []), newSkill.trim()];
    handleUpdate({ skills });
    setNewSkill('');
  };

  const removeSkill = (skill: string) => {
    const skills = (profile.skills || []).filter(s => s !== skill);
    handleUpdate({ skills });
  };

  const addPortfolioItem = () => {
    if (!newTitle.trim() || !newImageUrl.trim()) return;
    const newItem: PortfolioItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle.trim(),
      imageUrl: newImageUrl.trim(),
      description: newDescription.trim(),
      fabricCategory: newCategory.trim(),
      fabricOrigin: newOrigin.trim(),
    };
    const portfolio = [...(profile.portfolio || []), newItem];
    handleUpdate({ portfolio });
    setNewTitle('');
    setNewImageUrl('');
    setNewDescription('');
    setNewCategory('');
    setNewOrigin('');
  };

  const saveEditedItem = () => {
    if (!editingItem) return;
    const portfolio = (profile.portfolio || []).map(item => 
      item.id === editingItem.id ? editingItem : item
    );
    handleUpdate({ portfolio });
    setEditingItem(null);
  };

  const removePortfolioItem = (id: string) => {
    const portfolio = (profile.portfolio || []).filter(item => item.id !== id);
    handleUpdate({ portfolio });
  };

  return (
    <div className="space-y-16 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-12">
        <div className="space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-[#C5A059] block">Artisan Identity</span>
          <h2 className="text-5xl font-serif font-bold text-white tracking-tighter">Curation <span className="text-[#C5A059] italic text-3xl leading-none">& Portfolio.</span></h2>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Skills & Specialization */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h3 className="text-xs uppercase font-bold tracking-[0.4em] text-white/40 flex items-center gap-3">
              <Star size={14} className="text-[#C5A059]" /> Signature Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {profile.skills?.map(skill => (
                  <motion.span 
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="px-4 py-2 bg-[#C5A059]/10 text-[#C5A059] text-[10px] uppercase font-bold tracking-widest border border-[#C5A059]/20 rounded-sm flex items-center gap-2 group"
                  >
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <X size={12} />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="e.g. Bespoke Embroidery"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 bg-[#0A1428] border border-white/5 p-4 text-xs italic focus:outline-none focus:border-[#C5A059]/50 transition-all text-white placeholder:text-white/10"
              />
              <button 
                onClick={addSkill}
                className="bg-[#C5A059] text-[#050B18] p-4 rounded-sm hover:bg-white transition-all"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs uppercase font-bold tracking-[0.4em] text-white/40 flex items-center gap-3">
              <Briefcase size={14} className="text-[#C5A059]" /> Core Specializations
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {['Bridal Gowns', 'Traditional Attire', 'Modern Corporate', 'Avant-Garde'].map(spec => (
                <button
                  key={spec}
                  onClick={() => {
                    const specialization = profile.specialization?.includes(spec)
                      ? profile.specialization.filter(s => s !== spec)
                      : [...(profile.specialization || []), spec];
                    handleUpdate({ specialization });
                  }}
                  className={`p-4 text-[10px] uppercase font-bold tracking-[0.2em] border transition-all text-left ${
                    profile.specialization?.includes(spec)
                      ? 'bg-[#C5A059]/10 border-[#C5A059] text-[#C5A059]'
                      : 'bg-[#0A1428] border-white/5 text-white/30 hover:border-white/20'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio Gallery */}
        <div className="space-y-12">
          <h3 className="text-xs uppercase font-bold tracking-[0.4em] text-white/40 flex items-center gap-3">
            <ImageIcon size={14} className="text-[#C5A059]" /> Visual Commissions
          </h3>
          
          <div className="grid grid-cols-2 gap-6">
            <AnimatePresence>
              {profile.portfolio?.map(item => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative group aspect-[4/5] overflow-hidden rounded-sm border border-white/5"
                >
                  <img src={item.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={item.title} />
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center gap-4 p-4">
                    <p className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] mb-4">{item.title}</p>
                    <div className="flex gap-2">
                       <button 
                        onClick={() => setEditingItem(item)}
                        className="p-3 bg-white/10 text-white rounded-full hover:bg-[#C5A059] hover:text-[#050B18] transition-all"
                        title="Edit Project"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => removePortfolioItem(item.id)}
                        className="p-3 bg-red-500/20 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all"
                        title="Remove Project"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Add New Portfolio Item Card */}
            <div className="bg-[#0A1428] border border-dashed border-white/10 p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[7px] uppercase font-bold text-white/30 tracking-[0.3em]">Project Identity</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Imperial Silk Gown"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-[#050B18] border border-white/5 p-4 text-[10px] uppercase tracking-widest focus:outline-none focus:border-[#C5A059] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[7px] uppercase font-bold text-white/30 tracking-[0.3em]">High-Res visual Link</label>
                  <input 
                    type="text" 
                    placeholder="https://..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="w-full bg-[#050B18] border border-white/5 p-4 text-[10px] italic focus:outline-none focus:border-[#C5A059] transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[7px] uppercase font-bold text-white/30 tracking-[0.3em]">Textile Category</label>
                    <input 
                      type="text" 
                      placeholder="Ankara, Silk..."
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-[#050B18] border border-white/5 p-4 text-[10px] font-bold focus:outline-none focus:border-[#C5A059] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[7px] uppercase font-bold text-white/30 tracking-[0.3em]">Textile Origin</label>
                    <input 
                      type="text" 
                      placeholder="Lagos, Kano..."
                      value={newOrigin}
                      onChange={(e) => setNewOrigin(e.target.value)}
                      className="w-full bg-[#050B18] border border-white/5 p-4 text-[10px] font-bold focus:outline-none focus:border-[#C5A059] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[7px] uppercase font-bold text-white/30 tracking-[0.3em]">Craftsmanship Narrative</label>
                  <textarea 
                    placeholder="Describe the silhouette and technical approach..."
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className="w-full bg-[#050B18] border border-white/5 p-4 text-[10px] italic focus:outline-none focus:border-[#C5A059] transition-all min-h-[100px] resize-none"
                  />
                </div>
              </div>

              <button 
                onClick={addPortfolioItem}
                className="w-full py-5 bg-[#C5A059] text-[#050B18] text-[10px] uppercase font-bold tracking-[0.4em] hover:bg-white transition-all shadow-xl"
              >
                Append to Archives
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Edit Modal Overlay */}
      <AnimatePresence>
        {editingItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-6 md:p-12"
          >
            <div className="absolute inset-0 bg-[#050B18]/95 backdrop-blur-md" onClick={() => setEditingItem(null)} />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="relative w-full max-w-4xl bg-[#0A1428] border border-white/10 p-12 overflow-y-auto max-h-[90vh] rounded-sm"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="space-y-4">
                   <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-[#C5A059]">Refining Archive</span>
                   <h3 className="text-4xl font-serif italic text-white">{editingItem.title}</h3>
                </div>
                <button onClick={() => setEditingItem(null)} className="p-2 text-white/40 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                 <div className="space-y-8">
                    <div className="aspect-[4/5] bg-white/5 rounded-sm overflow-hidden relative border border-white/5">
                       <img src={editingItem.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                       <div className="absolute bottom-4 left-4 right-4">
                          <label className="bg-[#050B18]/80 backdrop-blur-md border border-white/10 p-3 flex items-center gap-3 cursor-pointer group hover:border-[#C5A059]/50 transition-all">
                             <Upload size={14} className="text-[#C5A059]" />
                             <span className="text-[9px] uppercase font-bold tracking-widest text-white/60">Upload New Visual</span>
                             <input type="file" className="hidden" onChange={(e) => {
                               // Simulate image upload by using a placeholder or actually handling the file
                               // In this environment, we'd traditionally use a base64 or a mock URL
                               // For now, let's just show the intent
                               showNotification('Secure Uplink established. Simulated file processing...', 'info');
                             }} />
                          </label>
                       </div>
                    </div>
                    <div className="space-y-2 text-[9px] text-white/20 italic">
                       * High-resolution visuals are prioritized in the Master Directory.
                    </div>
                 </div>

                 <div className="space-y-8">
                    <div className="space-y-4">
                       <div className="space-y-2">
                          <label className="text-[8px] uppercase font-bold text-white/30 tracking-widest">Project Identity</label>
                          <input 
                            type="text"
                            value={editingItem.title}
                            onChange={(e) => setEditingItem({...editingItem, title: e.target.value})}
                            className="w-full bg-[#050B18] border border-white/10 p-5 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                          />
                       </div>

                       <div className="space-y-2">
                          <label className="text-[8px] uppercase font-bold text-white/30 tracking-widest">Visual Link (Override)</label>
                          <input 
                            type="text"
                            value={editingItem.imageUrl}
                            onChange={(e) => setEditingItem({...editingItem, imageUrl: e.target.value})}
                            className="w-full bg-[#050B18] border border-white/10 p-5 text-xs italic text-white/60 focus:outline-none focus:border-[#C5A059]"
                          />
                       </div>

                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[8px] uppercase font-bold text-white/30 tracking-widest">Category</label>
                            <input 
                              type="text"
                              value={editingItem.fabricCategory || ''}
                              onChange={(e) => setEditingItem({...editingItem, fabricCategory: e.target.value})}
                              className="w-full bg-[#050B18] border border-white/10 p-5 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[8px] uppercase font-bold text-white/30 tracking-widest">Origin</label>
                            <input 
                              type="text"
                              value={editingItem.fabricOrigin || ''}
                              onChange={(e) => setEditingItem({...editingItem, fabricOrigin: e.target.value})}
                              className="w-full bg-[#050B18] border border-white/10 p-5 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                            />
                          </div>
                       </div>

                       <div className="space-y-2">
                          <label className="text-[8px] uppercase font-bold text-white/30 tracking-widest">Narrative Refinement</label>
                          <textarea 
                            value={editingItem.description}
                            onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                            className="w-full bg-[#050B18] border border-white/10 p-5 text-xs italic text-white/60 focus:outline-none focus:border-[#C5A059] min-h-[150px] resize-none"
                          />
                       </div>
                    </div>

                    <div className="flex gap-4 pt-12">
                       <button 
                        onClick={saveEditedItem}
                        className="flex-1 bg-[#C5A059] text-[#050B18] py-5 text-[10px] uppercase font-bold tracking-[0.4em] hover:bg-white transition-all shadow-[0_10px_40px_rgba(197,160,89,0.3)]"
                       >
                          Update Record
                       </button>
                    </div>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {isSaving && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed bottom-12 right-12 bg-[#C5A059] text-[#050B18] px-8 py-4 rounded-full flex items-center gap-3 font-bold shadow-2xl z-[100]"
        >
          <div className="w-4 h-4 border-2 border-[#050B18] border-t-transparent rounded-full animate-spin" />
          <span className="text-[10px] uppercase tracking-[0.3em]">Synchronizing Master Atelier...</span>
        </motion.div>
      )}
    </div>
  );
};

export default PortfolioEditor;
