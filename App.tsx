
import React, { useState, useEffect } from 'react';
import { ProposalScene } from './components/ProposalScene';
import { CelebrationScene } from './components/CelebrationScene';
import { BackgroundEffects } from './components/BackgroundEffects';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [hasSaidYes, setHasSaidYes] = useState(false);

  // Lock scroll and ensure desktop focus
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleYes = () => {
    setHasSaidYes(true);
  };

  const handleReset = () => {
    setHasSaidYes(false);
  };

  return (
    <div className="relative w-screen h-screen bg-[#FFF5F7] overflow-hidden">
      <BackgroundEffects isCelebration={hasSaidYes} />
      
      <AnimatePresence mode="wait">
        {!hasSaidYes ? (
          <motion.div
            key="proposal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <ProposalScene onYes={handleYes} />
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full h-full"
          >
            <CelebrationScene onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile restriction overlay */}
      <div className="lg:hidden fixed inset-0 z-[999] bg-pink-600 flex flex-col items-center justify-center text-white p-10 text-center">
        <h2 className="text-3xl font-romantic mb-4">A Magical Moment Awaits...</h2>
        <p className="text-lg">Please open this on a desktop or laptop to experience the full magic. ✨</p>
      </div>
    </div>
  );
};

export default App;
