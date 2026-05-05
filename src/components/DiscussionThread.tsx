import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { bidService } from '../services/db';
import { useNotifications } from './NotificationContext';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, MessageSquare, Clock } from 'lucide-react';
import { Bid, BidComment } from '../types';
import { Timestamp } from 'firebase/firestore';

interface DiscussionThreadProps {
  bid: Bid;
  onCommentAdded: () => void;
}

const DiscussionThread: React.FC<DiscussionThreadProps> = ({ bid, onCommentAdded }) => {
  const { user, profile } = useAuth();
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const { showNotification } = useNotifications();

  const handleSend = async () => {
    if (!text.trim() || !user || !profile) return;

    setIsSending(true);
    const newComment: BidComment = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: user.uid,
      authorName: profile.name,
      text: text.trim(),
      createdAt: Timestamp.now(),
    };

    try {
      await bidService.addBidComment(bid.id, newComment);
      setText('');
      onCommentAdded();
      showNotification('Message transmitted to the ledger.', 'success');
    } catch (err) {
      showNotification('Failed to sync message.', 'error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-8 bg-[#050B18]/50 p-8 rounded-sm border border-white/5">
      <div className="flex items-center gap-3 border-b border-white/5 pb-6">
        <MessageSquare size={16} className="text-[#C5A059]" />
        <h4 className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/60">Proposal Negotiation Thread</h4>
      </div>

      <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 scrollbar-hide">
        <AnimatePresence initial={false}>
          {bid.comments?.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, x: comment.authorId === user?.uid ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex flex-col ${comment.authorId === user?.uid ? 'items-end' : 'items-start'} gap-2`}
            >
              <div className="flex items-center gap-2">
                <span className="text-[8px] uppercase font-bold tracking-widest text-white/30">{comment.authorName}</span>
                <Clock size={10} className="text-white/10" />
                <span className="text-[8px] text-white/10">{comment.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className={`px-5 py-3 rounded-sm text-xs ${
                comment.authorId === user?.uid 
                  ? 'bg-[#C5A059] text-[#050B18] font-medium' 
                  : 'bg-white/5 text-white/70 border border-white/5'
              }`}>
                {comment.text}
              </div>
            </motion.div>
          ))}
          {(!bid.comments || bid.comments.length === 0) && (
            <div className="py-12 text-center">
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/10 font-bold italic">No digital ink has been spilled yet.</span>
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-2 pt-6 border-t border-white/5">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Compose secure message..."
          className="flex-1 bg-[#050B18] border border-white/5 p-4 text-[10px] uppercase tracking-widest text-white focus:outline-none focus:border-[#C5A059]/50 transition-all placeholder:text-white/10 italic"
        />
        <button
          onClick={handleSend}
          disabled={isSending || !text.trim()}
          className="bg-[#C5A059] text-[#050B18] p-4 rounded-sm hover:bg-white transition-all disabled:opacity-20"
        >
          {isSending ? <div className="w-5 h-5 border-2 border-[#050B18] border-t-transparent rounded-full animate-spin" /> : <Send size={20} />}
        </button>
      </div>
    </div>
  );
};

export default DiscussionThread;
