import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { reviewService } from '../services/db';
import { useNotifications } from './NotificationContext';
import { motion, AnimatePresence } from 'motion/react';
import { Star, X, Award, ShieldCheck } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';

interface ReviewModalProps {
  tailorId: string;
  tailorName: string;
  onClose: () => void;
  onSubmitted: () => void;
}

const ReviewModal: React.FC<ReviewModalProps> = ({ tailorId, tailorName, onClose, onSubmitted }) => {
  const { user, profile } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showNotification } = useNotifications();

  const handleSubmit = async () => {
    if (!user || !profile) return;

    setIsSubmitting(true);
    try {
      await reviewService.createReview({
        id: Math.random().toString(36).substr(2, 9),
        tailorId,
        customerId: user.uid,
        customerName: profile.name,
        rating,
        comment,
        createdAt: Timestamp.now(),
      });
      showNotification('Review archived in the Artisan Ledger.', 'success');
      onSubmitted();
      onClose();
    } catch (err) {
      showNotification('Failed to archive review.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-[#050B18]/90 backdrop-blur-xl z-[150] flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-[#0A1428] w-full max-w-lg rounded-sm border border-white/10 shadow-2xl overflow-hidden"
      >
        <div className="p-8 border-b border-white/5 flex justify-between items-center">
          <div className="space-y-1 text-left">
            <span className="text-[8px] uppercase font-bold tracking-[0.4em] text-[#C5A059]">Artisan Reputation</span>
            <h3 className="text-2xl font-serif italic font-bold text-white tracking-tight">Evaluate {tailorName}</h3>
          </div>
          <button onClick={onClose} className="text-white/20 hover:text-white"><X size={24} /></button>
        </div>

        <div className="p-8 space-y-8">
          <div className="flex justify-center gap-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={40}
                  fill={star <= rating ? '#C5A059' : 'transparent'}
                  className={star <= rating ? 'text-[#C5A059]' : 'text-white/10'}
                />
              </button>
            ))}
          </div>

          <div className="space-y-2 text-left">
            <label className="text-[8px] uppercase font-bold text-white/40 tracking-widest pl-1">Feedback Narrative</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Describe your collaborative experience..."
              className="w-full bg-[#050B18] border border-white/5 p-4 text-[10px] italic text-white focus:outline-none focus:border-[#C5A059]/50 transition-all min-h-[120px] resize-none"
            />
          </div>

          <div className="flex items-center gap-4 p-4 bg-[#C5A059]/5 border border-[#C5A059]/10 rounded-sm">
             <ShieldCheck size={20} className="text-[#C5A059]" />
             <p className="text-[10px] text-white/40 leading-relaxed font-light">
               Your evaluation directly impacts the artisan's guild status. Accuracy is paramount for the collective intelligence.
             </p>
          </div>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full py-5 bg-[#C5A059] text-[#050B18] font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-white transition-all disabled:opacity-20 flex items-center justify-center gap-3"
          >
            {isSubmitting ? 'Syncing...' : 'Submit Evaluation'} <Award size={16} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ReviewModal;
