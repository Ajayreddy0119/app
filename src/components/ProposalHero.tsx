"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const dodgeMessages = [
  "Are you sure? 🤔",
  "Think again 😄",
  "You can't escape love ❤️",
  "Nice try! 🏃‍♂️",
  "I'm too fast! ⚡",
  "Please? 🥺"
];

export default function ProposalHero({ onYes }: { onYes: () => void }) {
  const [showQuestion, setShowQuestion] = useState(false);
  const [noStyle, setNoStyle] = useState({});
  const [dodgeCount, setDodgeCount] = useState(0);
  
  useEffect(() => {
    // Show the secondary question after 4 seconds
    const timer = setTimeout(() => setShowQuestion(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleDodge = () => {
    const newCount = dodgeCount + 1;
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 80;
    const x = Math.max(0, Math.random() * maxX);
    const y = Math.max(0, Math.random() * maxY);

    setNoStyle({
      position: 'fixed',
      left: `${x}px`,
      top: `${y}px`,
      transition: 'left 0.3s ease, top 0.3s ease'
    });
    
    // On the 3rd attempt ("You can't escape love ❤️"), trigger the "No" email
    if (newCount === 3) {
      try {
        fetch('/api/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ response: 'No' })
        });
      } catch (e) {
        console.error('Failed to notify:', e);
      }
    }
    
    setDodgeCount(newCount);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen z-10 p-6 text-center">
      <AnimatePresence>
        {!showQuestion && (
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-4xl md:text-6xl text-white font-playfair drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] leading-relaxed"
          >
            I have something special to ask you...
          </motion.h1>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showQuestion && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="flex flex-col items-center"
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-poppins font-bold text-white drop-shadow-[0_0_20px_rgba(255,105,180,0.8)] mb-12"
            >
              Do you love me? ❤️
            </motion.h2>

            <div className="flex items-center justify-center gap-6 relative h-20 w-full max-w-md">
              <button 
                onClick={onYes}
                className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 px-10 rounded-full text-xl shadow-[0_0_20px_rgba(244,63,94,0.6)] hover:shadow-[0_0_30px_rgba(244,63,94,0.9)] hover:scale-110 transition-all duration-300"
              >
                Yes ❤️
              </button>
              
              <motion.button
                style={noStyle}
                onMouseEnter={handleDodge}
                onClick={handleDodge}
                onTouchStart={(e) => { e.preventDefault(); handleDodge(); }}
                animate={dodgeCount > 0 ? { rotate: [0, -10, 10, -10, 0] } : {}}
                transition={{ duration: 0.4 }}
                className="bg-white/30 backdrop-blur-md border border-white/50 text-white font-semibold py-4 px-10 rounded-full text-xl hover:bg-white/40 shadow-lg whitespace-nowrap z-50 text-shadow-md"
              >
                {dodgeCount > 0 ? dodgeMessages[dodgeCount % dodgeMessages.length] : "No 😢"}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
