
import React from 'react';
import { motion } from 'framer-motion';

interface BackgroundEffectsProps {
  isCelebration: boolean;
}

const HEART_COUNT = 15;
const BOKEH_COUNT = 20;

export const BackgroundEffects: React.FC<BackgroundEffectsProps> = ({ isCelebration }) => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Background Gradient */}
      <motion.div 
        animate={{ 
          background: isCelebration 
            ? "radial-gradient(circle at center, #FFF0F3 0%, #FFB3C1 100%)" 
            : "radial-gradient(circle at center, #FFF5F7 0%, #FFE5EC 100%)" 
        }}
        className="absolute inset-0 transition-colors duration-1000"
      />

      {/* Floating Hearts */}
      {[...Array(HEART_COUNT)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: "110%", 
            opacity: Math.random() * 0.5 + 0.1,
            scale: Math.random() * 0.5 + 0.5 
          }}
          animate={{ 
            y: "-10%",
            x: [null, (Math.random() - 0.5) * 100 + "px", (Math.random() - 0.5) * 100 + "px"]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 10 
          }}
          className="absolute text-pink-300 pointer-events-none select-none"
          style={{ fontSize: Math.random() * 20 + 20 + "px" }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Bokeh Lights */}
      {[...Array(BOKEH_COUNT)].map((_, i) => (
        <motion.div
          key={`bokeh-${i}`}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%", 
            opacity: 0 
          }}
          animate={{ 
            opacity: [0, 0.2, 0],
            scale: [0.5, 1.2, 0.5]
          }}
          transition={{ 
            duration: Math.random() * 5 + 5, 
            repeat: Infinity, 
            delay: Math.random() * 5 
          }}
          className="absolute rounded-full pointer-events-none"
          style={{ 
            width: Math.random() * 100 + 50 + "px",
            height: Math.random() * 100 + 50 + "px",
            background: `radial-gradient(circle, ${isCelebration ? '#FFD7E0' : '#FFEDF1'} 0%, transparent 70%)`
          }}
        />
      ))}
    </div>
  );
};
