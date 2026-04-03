"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';

export default function FinalProposal() {
  const [windowSize, setWindowSize] = React.useState({ width: 0, height: 0 });
  
  React.useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      className="flex flex-col items-center justify-center min-h-screen text-center z-20 px-4"
    >
      {windowSize.width > 0 && <Confetti width={windowSize.width} height={windowSize.height} recycle={true} numberOfPieces={200} colors={['#ffb3c6', '#ff8fab', '#fb6f92', '#ffffff']} />}
      
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 1.5 }}
        className="bg-white/20 backdrop-blur-xl border border-white/40 p-8 md:p-14 rounded-3xl shadow-[0_0_60px_rgba(255,105,180,0.4)] max-w-2xl"
      >
        <p className="text-2xl md:text-4xl text-white leading-relaxed font-playfair mb-8 drop-shadow-md italic">
          &ldquo;Every moment with you feels magical.<br/>
          Every smile of yours lights up my world.<br/>
          I promise to cherish you forever.&rdquo;
        </p>
        <motion.p 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 3, duration: 1, type: "spring" }}
          className="text-5xl md:text-7xl font-poppins font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-100 via-white to-pink-100 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)] mt-6"
        >
          I love you ❤️
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
