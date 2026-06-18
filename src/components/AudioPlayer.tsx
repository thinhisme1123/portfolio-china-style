"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music } from "lucide-react";
import SplashScreen from "./SplashScreen";
import type { SplashData } from "@/config/portfolioData";

export default function AudioPlayer({ splashData }: { splashData?: SplashData }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio (make sure to add an actual mp3 file to your public folder later)
    audioRef.current = new Audio("/audio/dan-tranh.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.error("Audio playback failed:", err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  const handleSplashEnter = () => {
    setShowSplash(false);
    if (!audioRef.current) return;
    audioRef.current.play().catch((err) => {
      console.error("Audio playback failed on enter:", err);
    });
    setIsPlaying(true);
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <SplashScreen 
            onEnter={handleSplashEnter} 
            enterText={splashData?.enterText || "Chạm để bước vào"} 
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 left-6 z-50">
        <div className="relative">
          {/* Ripple Effects for playing state */}
          {isPlaying && (
          <>
            <motion.div
              className="absolute inset-0 rounded-full border border-[var(--color-imperial)]"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-[var(--color-imperial)]"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.6,
              }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-[var(--color-imperial)]"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 3.4, opacity: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: 1.2,
              }}
            />
          </>
        )}

        {/* Button */}
        <button
          onClick={togglePlay}
          className={`relative flex h-11 w-11 items-center justify-center rounded-full bg-[var(--background)] border shadow-md transition-all duration-500 overflow-hidden ${
            isPlaying
              ? "border-[var(--color-imperial)] text-[var(--color-imperial)]"
              : "border-[var(--color-ink)]/20 text-[var(--color-ink)]/50 hover:text-[var(--color-ink)] hover:border-[var(--color-ink)]/50"
          }`}
          aria-label={isPlaying ? "Tắt nhạc" : "Bật nhạc"}
        >
          {/* Subtle background texture for the button */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')] opacity-30 pointer-events-none" />
          
          <Music size={18} className="relative z-10" />
          
          {/* Strike-through line when paused */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              <div className="w-[22px] h-[1.5px] bg-current rotate-45" />
            </div>
          )}
        </button>
      </div>
    </div>
    </>
  );
}
