
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

interface ProposalSceneProps {
  onYes: () => void;
}

export const ProposalScene: React.FC<ProposalSceneProps> = ({ onYes }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = useCallback(() => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const btn = noButtonRef.current.getBoundingClientRect();

    // Calculate safe boundaries
    const maxX = container.width - btn.width - 100;
    const maxY = container.height - btn.height - 100;
    const minX = 100;
    const minY = 100;

    const newX = Math.random() * (maxX - minX) + minX - (container.width / 2);
    const newY = Math.random() * (maxY - minY) + minY - (container.height / 2);

    setNoButtonPos({ x: newX, y: newY });
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative flex flex-col items-center justify-center w-full h-full p-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center z-10"
      >
        <h1 className="text-5xl md:text-7xl font-elegant text-[#D62828] mb-6 drop-shadow-sm">
          Amsah,
        </h1>
        <p className="text-3xl md:text-4xl font-romantic text-[#E63946] mb-12 max-w-2xl leading-relaxed">
          Will you be my Valentine and marry me and be mine forever?
        </p>

        <div className="flex items-center justify-center gap-12 mt-8 min-h-[100px] relative">
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(230, 57, 70, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: ["0px 0px 0px rgba(230, 57, 70, 0)", "0px 0px 20px rgba(230, 57, 70, 0.4)", "0px 0px 0px rgba(230, 57, 70, 0)"]
            }}
            transition={{
              boxShadow: { repeat: Infinity, duration: 2 }
            }}
            onClick={onYes}
            className="px-12 py-4 bg-[#E63946] text-white text-2xl font-bold rounded-full shadow-lg transition-colors hover:bg-[#D62828]"
          >
            YES!
          </motion.button>

          <motion.button
            ref={noButtonRef}
            animate={{ x: noButtonPos.x, y: noButtonPos.y }}
            onMouseEnter={moveNoButton}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            className="px-8 py-4 bg-gray-300 text-gray-600 text-xl font-medium rounded-full cursor-default"
          >
            No
          </motion.button>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-16 text-gray-400 italic font-light text-sm"
        >
          Disclaimer: The ‘No’ button is emotionally unavailable and cannot be clicked 😌💖
        </motion.p>
      </motion.div>

      {/* Decorative Illustrations */}
      <div className="absolute top-10 left-10 opacity-20 pointer-events-none">
        <img src="https://picsum.photos/seed/flower1/300/300" className="w-48 h-48 rounded-full border-4 border-pink-200" alt="flower" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-20 pointer-events-none">
        <img src="https://picsum.photos/seed/flower2/300/300" className="w-48 h-48 rounded-full border-4 border-pink-200" alt="flower" />
      </div>
    </div>
  );
};
