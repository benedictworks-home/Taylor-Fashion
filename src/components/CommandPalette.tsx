import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Command, ShoppingBag, Wand2, Briefcase, Activity, User, LogOut, ArrowRight, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { user, profile, logout } = useAuth();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const actions = [
    { id: 'home', label: 'Grand Central', icon: <Home size={18} />, path: '/', shortcut: 'H' },
    { id: 'marketplace', label: ' текстиле Bazaar', icon: <ShoppingBag size={18} />, path: '/marketplace', shortcut: 'B' },
    { id: 'design-lab', label: 'Bespoke Design Lab', icon: <Wand2 size={18} />, path: '/design-lab', shortcut: 'L' },
    { id: 'artisans', label: 'Artisan Directory', icon: <User size={18} />, path: '/artisans', shortcut: 'A' },
    { id: 'dashboard', label: 'Private Dashboard', icon: <Activity size={18} />, path: '/dashboard', shortcut: 'D' },
  ];

  const filteredActions = actions.filter(a => 
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleAction = (path: string) => {
    navigate(path);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#050B18]/90 backdrop-blur-3xl z-[300]"
            onClick={() => setIsOpen(false)}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed left-1/2 top-1/4 -translate-x-1/2 w-full max-w-2xl bg-[#0A1428] z-[310] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,1)] rounded-sm overflow-hidden"
          >
            <div className="relative p-6 border-b border-white/5 bg-[#050B18]/50">
               <Search className="absolute left-10 top-1/2 -translate-y-1/2 text-[#C5A059]" size={20} />
               <input 
                 autoFocus
                 placeholder="Search the Maison Intelligence..." 
                 value={query}
                 onChange={(e) => setQuery(e.target.value)}
                 className="w-full bg-transparent pl-12 pr-4 py-4 text-xl font-serif italic text-white focus:outline-none placeholder:text-white/10"
               />
               <div className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-sm text-[8px] font-bold text-white/40 uppercase tracking-widest">
                  Esc to exit
               </div>
            </div>

            <div className="p-4 max-h-[400px] overflow-y-auto scrollbar-hide">
               <div className="px-4 py-2 mb-2">
                 <span className="text-[9px] uppercase font-bold tracking-[0.4em] text-white/20">Maison Shortcuts</span>
               </div>
               <div className="space-y-1">
                  {filteredActions.map(action => (
                    <button 
                      key={action.id}
                      onClick={() => handleAction(action.path)}
                      className="w-full flex items-center justify-between p-4 bg-transparent hover:bg-white/5 rounded-sm transition-all group"
                    >
                      <div className="flex items-center gap-4 text-white/60 group-hover:text-[#C5A059]">
                        {action.icon}
                        <span className="text-sm font-serif italic">{action.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <span className="text-[8px] font-mono text-white/10 group-hover:text-[#C5A059]/40">{action.path}</span>
                         <span className="w-6 h-6 flex items-center justify-center bg-white/5 border border-white/10 rounded-xs text-[10px] font-bold text-white/30 group-hover:text-white transition-colors">
                            {action.shortcut}
                         </span>
                      </div>
                    </button>
                  ))}
               </div>

               {user && (
                 <>
                   <div className="px-4 py-2 mt-8 mb-2 border-t border-white/5 pt-6">
                     <span className="text-[9px] uppercase font-bold tracking-[0.4em] text-white/20">Authenticated Context</span>
                   </div>
                   <button 
                    onClick={() => handleAction('/dashboard')}
                    className="w-full flex items-center justify-between p-4 bg-transparent hover:bg-white/5 rounded-sm transition-all group"
                   >
                     <div className="flex items-center gap-4 text-white/60 group-hover:text-[#C5A059]">
                        <User size={18} />
                        <span className="text-sm font-serif italic">Signed in as {profile?.name || user.email}</span>
                     </div>
                     <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#C5A059]" />
                   </button>
                   <button 
                    onClick={() => { logout(); setIsOpen(false); }}
                    className="w-full flex items-center justify-between p-4 bg-transparent hover:bg-red-500/10 rounded-sm transition-all group"
                   >
                     <div className="flex items-center gap-4 text-white/60 group-hover:text-red-400">
                        <LogOut size={18} />
                        <span className="text-sm font-serif italic">Terminate Session</span>
                     </div>
                   </button>
                 </>
               )}
            </div>

            <div className="p-4 bg-[#050B18]/80 border-t border-white/5 flex justify-between items-center">
               <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                     <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse" />
                     <span className="text-[8px] uppercase font-bold text-white/20 tracking-widest">System Online</span>
                  </div>
               </div>
               <span className="text-[8px] font-mono text-white/5 uppercase tracking-[0.2em]">Press Ctrl+K to trigger anywhere</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
