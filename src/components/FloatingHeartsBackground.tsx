"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Heart {
  id: number;
  left: number;
  duration: number;
  size: number;
  opacity: number;
}

export default function FloatingHeartsBackground() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(current => {
        const newHearts = [
          ...current,
          {
            id: Math.random(),
            left: Math.random() * 100,
            duration: Math.random() * 8 + 6,
            size: Math.random() * 15 + 10,
            opacity: Math.random() * 0.4 + 0.2
          }
        ];
        // Keep array size manageable
        if (newHearts.length > 30) newHearts.shift();
        return newHearts;
      });
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map(heart => (
        <motion.div
          key={heart.id}
          initial={{ y: '100vh', x: `${heart.left}vw`, opacity: heart.opacity, scale: 0 }}
          animate={{ y: '-10vh', opacity: 0, scale: 1.5 }}
          transition={{ duration: heart.duration, ease: 'linear' }}
          className="absolute bottom-0 text-white select-none mix-blend-screen"
          style={{ fontSize: `${heart.size}px`, textShadow: '0 0 10px rgba(255,192,203,0.8)' }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
