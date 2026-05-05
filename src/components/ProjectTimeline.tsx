import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Clock, Package, Truck, Award } from 'lucide-react';
import { DesignRequestStatus } from '../types';

interface ProjectTimelineProps {
  status: DesignRequestStatus;
}

const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ status }) => {
  const stages: { id: DesignRequestStatus; label: string; icon: React.ReactNode }[] = [
    { id: 'pending', label: 'Drafting', icon: <Clock size={14} /> },
    { id: 'bidding', label: 'Bidding', icon: <Circle size={14} /> },
    { id: 'accepted', label: 'Contracted', icon: <CheckCircle2 size={14} /> },
    { id: 'in-production', label: 'Production', icon: <Package size={14} /> },
    { id: 'shipped', label: 'Dispatched', icon: <Truck size={14} /> },
    { id: 'completed', label: 'Archived', icon: <Award size={14} /> },
  ];

  const currentIndex = stages.findIndex(s => s.id === status);

  return (
    <div className="w-full py-8">
      <div className="relative flex justify-between">
        {/* Progress Line */}
        <div className="absolute top-[18px] left-0 w-full h-[1px] bg-white/5 -z-10" />
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(currentIndex / (stages.length - 1)) * 100}%` }}
          className="absolute top-[18px] left-0 h-[1px] bg-[#C5A059] -z-10 shadow-[0_0_10px_#C5A059]"
        />

        {stages.map((stage, idx) => {
          const isActive = idx <= currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div key={stage.id} className="flex flex-col items-center gap-4 group">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-700 ${
                  isCurrent 
                    ? 'bg-[#C5A059] border-[#C5A059] text-[#050B18] shadow-[0_0_20px_rgba(197,160,89,0.3)] scale-110' 
                    : isActive 
                      ? 'bg-[#050B18] border-[#C5A059] text-[#C5A059]' 
                      : 'bg-[#050B18] border-white/10 text-white/20'
                }`}
              >
                {stage.icon}
              </div>
              <div className="text-center space-y-1">
                <span className={`block text-[8px] uppercase font-bold tracking-[0.2em] transition-colors ${
                  isActive ? 'text-white' : 'text-white/20'
                }`}>
                  {stage.label}
                </span>
                {isCurrent && (
                  <motion.span 
                    layoutId="activePointer"
                    className="block w-1 h-1 bg-[#C5A059] rounded-full mx-auto"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectTimeline;
