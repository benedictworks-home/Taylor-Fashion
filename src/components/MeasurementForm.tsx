import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Ruler, Save, RefreshCcw, Info, ChevronRight, Activity } from 'lucide-react';
import { MeasurementProfile } from '../types';
import { userService } from '../services/db';
import { useAuth } from './AuthContext';
import { useNotifications } from './NotificationContext';
import { Timestamp } from 'firebase/firestore';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

interface MeasurementFormProps {
  initialData?: MeasurementProfile;
  onSave?: () => void;
}

const MeasurementForm: React.FC<MeasurementFormProps> = ({ initialData, onSave }) => {
  const { user } = useAuth();
  const { showNotification } = useNotifications();
  const [unit, setUnit] = useState<'cm' | 'inch'>(initialData?.unit || 'cm');
  const [loading, setLoading] = useState(false);
  
  const [values, setValues] = useState({
    neck: initialData?.neck || 0,
    chest: initialData?.chest || 0,
    waist: initialData?.waist || 0,
    hips: initialData?.hips || 0,
    sleeveLength: initialData?.sleeveLength || 0,
    shoulderWidth: initialData?.shoulderWidth || 0,
    fullLength: initialData?.fullLength || 0,
  });

  const radarData = [
    { subject: 'Neck', A: values.neck || 0 },
    { subject: 'Chest', A: values.chest || 0 },
    { subject: 'Waist', A: values.waist || 0 },
    { subject: 'Hips', A: values.hips || 0 },
    { subject: 'Shoulders', A: values.shoulderWidth || 0 },
    { subject: 'Sleeve', A: values.sleeveLength || 0 },
  ];

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const profile: MeasurementProfile = {
        unit,
        ...values,
        updatedAt: Timestamp.now()
      };
      await userService.updateUser(user.uid, { measurements: profile });
      showNotification('Anatomical data synchronized with the secure ledger.', 'success');
      if (onSave) onSave();
    } catch (error) {
      showNotification('Failed to update measurement profile.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { id: 'neck', label: 'Neck Circumference' },
    { id: 'chest', label: 'Chest / Burst' },
    { id: 'waist', label: 'Natural Waist' },
    { id: 'hips', label: 'Full Hips' },
    { id: 'shoulderWidth', label: 'Shoulder to Shoulder' },
    { id: 'sleeveLength', label: 'Sleeve Length' },
    { id: 'fullLength', label: 'Total Garment Length' },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <div className="bg-[#0A1428] border border-white/5 p-10 rounded-sm space-y-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Ruler size={100} />
        </div>

        <div className="flex justify-between items-end border-b border-white/10 pb-8">
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.5em] text-[#C5A059] font-bold">Standardized Sizing</span>
            <h3 className="text-4xl font-serif italic text-white font-bold">Body Metrics.</h3>
          </div>
          <div className="flex bg-white/5 p-1 rounded-sm border border-white/10">
            {(['cm', 'inch'] as const).map((u) => (
              <button
                key={u}
                onClick={() => setUnit(u)}
                className={`px-4 py-1.5 text-[9px] uppercase font-bold tracking-widest transition-all ${
                  unit === u ? 'bg-[#C5A059] text-[#050B18]' : 'text-white/40 hover:text-white'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {fields.map((field) => (
            <div key={field.id} className="space-y-3 group">
              <label className="text-[10px] uppercase font-bold tracking-widest text-white/30 group-focus-within:text-[#C5A059] transition-colors flex items-center gap-2">
                {field.label} <Info size={10} className="opacity-50" />
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={values[field.id as keyof typeof values] || ''}
                  onChange={(e) => setValues({ ...values, [field.id]: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-[#050B18] border border-white/10 p-4 text-white text-lg font-serif italic focus:outline-none focus:border-[#C5A059]/50 transition-all placeholder:text-white/5"
                  placeholder="0.00"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] uppercase font-bold text-white/20">{unit}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 flex justify-between items-center bg-[#050B18]/50 -mx-10 -mb-10 p-10 mt-8 border-t border-white/5">
          <p className="text-[10px] text-white/30 italic max-w-[200px] leading-relaxed">
            These measurements are used for precision tailoring.
          </p>
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-8 py-4 bg-[#C5A059] text-[#050B18] text-[10px] uppercase font-bold tracking-[0.3em] hover:bg-white transition-all flex items-center gap-3 shadow-2xl disabled:opacity-50"
          >
            {loading ? <RefreshCcw className="animate-spin" size={16} /> : <Save size={16} />}
            Archiving
          </button>
        </div>
      </div>

      <div className="bg-[#0A1428] border border-white/5 p-10 rounded-sm flex flex-col items-center justify-center space-y-10 relative overflow-hidden">
         <div className="absolute top-0 left-0 p-8 opacity-[0.02] pointer-events-none">
            <Activity size={240} />
         </div>
         <div className="space-y-4 text-center relative z-10">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-bold">Anatomical Digital Twin</span>
            <h4 className="text-2xl font-serif italic text-white/90">Bespoke Fit Analysis</h4>
         </div>

         {/* Technical Scan Overlay */}
         <motion.div 
            animate={{ 
               top: ['0%', '100%', '0%'],
               opacity: [0, 0.2, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 w-full h-[2px] bg-[#C5A059] shadow-[0_0_20px_#C5A059] z-20 pointer-events-none"
         />

         <div className="w-full h-[400px] relative z-10">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={50}>
               <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.05)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10, fontWeight: 'bold' }} />
                  <Radar 
                    name="Body Metrics" 
                    dataKey="A" 
                    stroke="#C5A059" 
                    fill="#C5A059" 
                    fillOpacity={0.2} 
                    strokeWidth={2}
                  />
               </RadarChart>
            </ResponsiveContainer>
         </div>

         <div className="grid grid-cols-3 gap-6 w-full pt-8 border-t border-white/5">
            <div className="text-center space-y-1">
               <span className="block text-[8px] uppercase tracking-[0.2em] text-white/20">Precision</span>
               <span className="text-[#C5A059] font-mono text-xs">A++</span>
            </div>
            <div className="text-center space-y-1">
               <span className="block text-[8px] uppercase tracking-[0.2em] text-white/20">Symmetry</span>
               <span className="text-[#C5A059] font-mono text-xs">98.4%</span>
            </div>
            <div className="text-center space-y-1">
               <span className="block text-[8px] uppercase tracking-[0.2em] text-white/20">Fidelity</span>
               <span className="text-[#C5A059] font-mono text-xs">High</span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default MeasurementForm;
