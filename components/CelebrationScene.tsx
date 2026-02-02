
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface CelebrationSceneProps {
  onReset: () => void;
}

export const CelebrationScene: React.FC<CelebrationSceneProps> = ({ onReset }) => {
  useEffect(() => {
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full relative z-20 px-4">
      {/* Decorative Side Arches (Matching the requested layout) */}
      <div className="fixed bottom-0 left-0 p-12 pointer-events-none opacity-40 hidden xl:block">
        <div className="w-64 h-96 rounded-t-full overflow-hidden border-4 border-white shadow-lg">
          <img src="https://images.unsplash.com/photo-1522673607200-1648835ce486?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="flowers" />
        </div>
      </div>
      <div className="fixed bottom-0 right-0 p-12 pointer-events-none opacity-40 hidden xl:block">
        <div className="w-64 h-96 rounded-t-full overflow-hidden border-4 border-white shadow-lg">
          <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="flowers" />
        </div>
      </div>

      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: -2 }}
        transition={{ type: "spring", bounce: 0.4, duration: 1.5 }}
        className="relative mb-8 z-30"
      >
        {/* Premium Polaroid Frame */}
        <div className="bg-[#fdfdfd] p-5 pb-16 shadow-[20px_40px_80px_rgba(0,0,0,0.15)] transform hover:rotate-0 transition-transform duration-700 ease-out border border-gray-100">
          <div className="w-[300px] h-[450px] md:w-[380px] md:h-[570px] overflow-hidden bg-pink-50 relative group">
            <img 
              src="amsah.jpg" 
              alt="Amsah" 
              className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
              onError={(e) => {
                // High-quality fallback portrait that captures the romantic mood
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=800";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-500/15 via-transparent to-transparent pointer-events-none"></div>
          </div>
          <div className="mt-8 text-center">
            <p className="font-romantic text-4xl text-gray-800 tracking-tight">Our Forever ✨</p>
          </div>
          
          {/* Polaroid Shine Effect */}
          <div className="absolute inset-0 pointer-events-none opacity-50 bg-gradient-to-tr from-white/0 via-white/10 to-white/20"></div>
        </div>
        
        {/* Floating Icons with increased Z-index and charm */}
        <motion.div 
          animate={{ y: [0, -25, 0], rotate: [0, 15, -15, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          className="absolute -top-10 -right-10 text-8xl drop-shadow-xl select-none"
        >
          💍
        </motion.div>
        <motion.div 
          animate={{ scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="absolute -bottom-10 -right-10 text-7xl drop-shadow-lg select-none"
        >
          💖
        </motion.div>
        <motion.div 
          animate={{ scale: [0.8, 1.1, 0.8], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
          className="absolute top-1/2 -left-16 text-6xl drop-shadow-sm select-none"
        >
          ✨
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="text-center relative z-40"
      >
        <h1 className="text-6xl md:text-8xl font-romantic text-[#E63946] mb-4 drop-shadow-lg">
          She said YES!
        </h1>
        <p className="text-2xl md:text-4xl font-elegant tracking-[0.2em] text-gray-600/80 uppercase">
          Forever starts now
        </p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 6 }}
        onClick={onReset}
        className="mt-12 px-8 py-3 text-gray-400 hover:text-pink-500 transition-all duration-300 text-sm font-medium uppercase tracking-[0.3em] hover:tracking-[0.4em] border border-transparent hover:border-pink-200 rounded-full"
      >
        Replay Proposal
      </motion.button>
    </div>
  );
};
