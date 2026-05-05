import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { userService } from '../services/db';
import { motion } from 'motion/react';
import { User, Scissors, MapPin, Check } from 'lucide-react';
import { UserRole } from '../types';

const Onboarding: React.FC = () => {
  const { user, refreshProfile } = useAuth();
  const [role, setRole] = useState<UserRole>('customer');
  const [city, setCity] = useState('');
  const [bio, setBio] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      await userService.createUser(user.uid, {
        uid: user.uid,
        name: user.displayName || 'User',
        email: user.email || '',
        role,
        city,
        bio,
        avatar: user.photoURL || '',
      });
      await refreshProfile();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#0A1428] p-12 rounded-sm shadow-2xl border border-white/5 relative"
      >
        <div className="absolute top-0 inset-x-0 h-1 bg-[#C5A059]" />
        
        <div className="space-y-4 mb-12">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#C5A059]">Welcome to the Collective</span>
          <h1 className="text-4xl font-serif font-bold text-white tracking-tight">Identity Registration</h1>
          <div className="w-12 h-0.5 bg-[#C5A059]/30" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Role Selection */}
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 mb-6 underline decoration-[#C5A059]/30 underline-offset-8">Select Your Path</label>
            <div className="grid grid-cols-2 gap-6">
              <button
                type="button"
                onClick={() => setRole('customer')}
                className={`p-8 border rounded-sm flex flex-col items-center gap-5 transition-all relative group overflow-hidden ${role === 'customer' ? 'border-[#C5A059] bg-[#C5A059]/5' : 'border-white/5 opacity-40 hover:opacity-100 hover:bg-white/5'}`}
              >
                <div className={`p-5 rounded-full z-10 transition-colors ${role === 'customer' ? 'bg-[#C5A059] text-[#050B18]' : 'bg-white/5 text-white/50'}`}>
                  <User size={32} />
                </div>
                <div className="text-center z-10">
                  <span className="block font-bold uppercase tracking-[0.2em] text-[10px] mb-1">Customer</span>
                  <span className="text-[9px] opacity-40 uppercase tracking-widest">Design Access</span>
                </div>
                {role === 'customer' && <motion.div layoutId="check" className="absolute top-4 right-4 text-[#C5A059]"><Check size={18} /></motion.div>}
              </button>

              <button
                type="button"
                onClick={() => setRole('tailor')}
                className={`p-8 border rounded-sm flex flex-col items-center gap-5 transition-all relative group overflow-hidden ${role === 'tailor' ? 'border-[#C5A059] bg-[#C5A059]/5' : 'border-white/5 opacity-40 hover:opacity-100 hover:bg-white/5'}`}
              >
                <div className={`p-5 rounded-full z-10 transition-colors ${role === 'tailor' ? 'bg-[#C5A059] text-[#050B18]' : 'bg-white/5 text-white/50'}`}>
                  <Scissors size={32} />
                </div>
                <div className="text-center z-10">
                  <span className="block font-bold uppercase tracking-[0.2em] text-[10px] mb-1">Master Tailor</span>
                  <span className="text-[9px] opacity-40 uppercase tracking-widest">Bidding Rights</span>
                </div>
                {role === 'tailor' && <motion.div layoutId="check" className="absolute top-4 right-4 text-[#C5A059]"><Check size={18} /></motion.div>}
              </button>
            </div>
          </div>

          {/* City */}
          <div className="space-y-3">
            <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 flex items-center gap-3">
              <MapPin size={14} className="text-[#C5A059]" /> Primary Jurisdiction
            </label>
            <input 
              required
              placeholder="Lagos, Accra, Nairobi..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-[#050B18]/50 border border-white/10 p-5 rounded-sm focus:outline-none focus:border-[#C5A059]/50 transition-all font-light tracking-wide text-white/80 placeholder:opacity-20" 
            />
          </div>

          {/* Bio */}
          <div className="space-y-3">
            <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">Credential Statement</label>
            <textarea 
              placeholder={role === 'customer' ? "Your stylistic intent..." : "Your craftsmanship heritage..."}
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-[#050B18]/50 border border-white/10 p-5 rounded-sm focus:outline-none focus:border-[#C5A059]/50 transition-all font-light italic leading-relaxed text-white/80 placeholder:opacity-20"
            />
          </div>

          <button 
            type="submit" 
            disabled={submitting}
            className="w-full bg-[#C5A059] text-[#050B18] py-5 font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-white hover:text-[#050B18] transition-all disabled:opacity-30 shadow-[0_10px_20px_rgba(197,160,89,0.2)] mt-4"
          >
            {submitting ? 'Authenticating...' : 'Enter the Maison'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Onboarding;
