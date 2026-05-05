import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'motion/react';

const TechnicalCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 250 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      const isPointer = window.getComputedStyle(target).cursor === 'pointer' || 
                       target.tagName === 'BUTTON' || 
                       target.tagName === 'A';
      setIsHovering(isPointer);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* Outer ring */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 60 : 32,
          height: isHovering ? 60 : 32,
          borderColor: isHovering ? 'rgba(197, 160, 89, 0.8)' : 'rgba(255, 255, 255, 0.2)',
          borderWidth: isHovering ? '1px' : '1px',
        }}
        className="fixed top-0 left-0 border rounded-full transition-colors duration-300"
      />
      
      {/* Inner dot / crosshair */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 0 : 1,
          backgroundColor: '#C5A059',
        }}
        className="fixed top-0 left-0 w-1 h-1 rounded-full shadow-[0_0_10px_#C5A059]"
      />

      {/* Technical corner accents when hovering */}
      <AnimatePresence>
        {isHovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            style={{
              x: springX,
              y: springY,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="fixed top-0 left-0 w-16 h-16 pointer-events-none"
          >
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#C5A059]" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#C5A059]" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#C5A059]" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#C5A059]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TechnicalCursor;
