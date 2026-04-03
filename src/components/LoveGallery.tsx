"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const memories = [
  { img: "/images/memory1.jpeg", caption: "The day everything started" },
  { img: "/images/memory3.jpeg", caption: "Our favorite moment together" },
  { img: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&q=80&w=800", caption: "The smile that changed my life" }
];

export default function LoveGallery({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => {
        if (prev === memories.length - 1) {
          clearInterval(timer);
          setTimeout(onComplete, 3000); // 3 seconds after last image, show finale
          return prev;
        }
        return prev + 1;
      });
    }, 4500);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen w-full relative z-10 px-4"
    >
      <div className="w-full max-w-2xl aspect-[4/3] relative rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.4)] border border-white/30 backdrop-blur-xl group">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 flex flex-col items-center justify-end pb-8 bg-cover bg-center transition-transform duration-[4000ms] group-hover:scale-110"
            style={{ backgroundImage: `url(${memories[index].img})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <motion.h3
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="relative text-3xl md:text-5xl text-white font-playfair font-bold text-center px-6 drop-shadow-xl"
            >
              {memories[index].caption}
            </motion.h3>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
