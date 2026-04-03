"use client";
import { useState, useRef, useEffect } from "react";
import HeartCursor from "@/components/HeartCursor";
import FloatingHeartsBackground from "@/components/FloatingHeartsBackground";
import ProposalHero from "@/components/ProposalHero";
import LoveGallery from "@/components/LoveGallery";
import FinalProposal from "@/components/FinalProposal";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [step, setStep] = useState<"hero" | "explosion" | "gallery" | "final">("hero");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Attempt to play music on first interaction
  useEffect(() => {
    const enableAudio = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(e => console.log("Audio play blocked by browser", e));
      }
    };
    window.addEventListener("click", enableAudio, { once: true });
    return () => window.removeEventListener("click", enableAudio);
  }, []);

  const handleYes = async () => {
    setStep("explosion");
    setTimeout(() => setStep("gallery"), 3500);
    
    // Send email notification
    try {
      await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ response: 'Yes' })
      });
    } catch (e) {
      console.error('Failed to notify:', e);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-300 via-rose-300 to-[#e2b0ff]">
      <audio ref={audioRef} loop src="https://cdn.pixabay.com/download/audio/2022/01/26/audio_d0c6ff1bc0.mp3?filename=romantic-piano-114227.mp3" />
      
      <HeartCursor />
      <FloatingHeartsBackground />

      <AnimatePresence mode="wait">
        {step === "hero" && <ProposalHero key="hero" onYes={handleYes} />}
        
        {step === "explosion" && (
          <motion.div 
            key="explosion"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 1.5 }}
            className="flex items-center justify-center min-h-screen z-50 text-center px-4"
          >
            <h1 className="text-4xl md:text-6xl text-white font-playfair font-bold drop-shadow-[0_0_30px_rgba(255,255,255,1)]">
              You just made me the happiest person alive ❤️
            </h1>
          </motion.div>
        )}

        {step === "gallery" && <LoveGallery key="gallery" onComplete={() => setStep("final")} />}
        
        {step === "final" && <FinalProposal key="final" />}
      </AnimatePresence>
    </main>
  );
}
