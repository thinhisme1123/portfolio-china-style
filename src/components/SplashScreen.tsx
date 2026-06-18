"use client";

import { motion } from "framer-motion";

interface SplashScreenProps {
  onEnter: () => void;
  enterText: string;
}

export default function SplashScreen({ onEnter, enterText }: SplashScreenProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none overflow-hidden">
      {/* Left Door */}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 bg-[#0a0a0a] border-r border-white/5 pointer-events-auto"
        initial={{ x: "0%" }}
        exit={{ x: "-100%" }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        onClick={onEnter}
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')] opacity-10 pointer-events-none" />
      </motion.div>

      {/* Right Door */}
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 bg-[#0a0a0a] border-l border-white/5 pointer-events-auto"
        initial={{ x: "0%" }}
        exit={{ x: "100%" }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        onClick={onEnter}
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')] opacity-10 pointer-events-none" />
      </motion.div>

      {/* Center Seal / Text */}
      <motion.button
        className="relative z-10 pointer-events-auto flex flex-col items-center justify-center px-4 py-8 border-[3px] border-[#c13030] bg-[#0a0a0a]/80 cursor-pointer shadow-2xl hover:bg-[#c13030]/10 transition-colors duration-500 group"
        onClick={onEnter}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.5 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        style={{
          boxShadow: "0 0 40px rgba(193, 48, 48, 0.1)",
        }}
        aria-label="Enter"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')] opacity-20 pointer-events-none" />
        
        {/* Border decorative elements */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#c13030]/50" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#c13030]/50" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#c13030]/50" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#c13030]/50" />

        <span className="font-serif text-2xl sm:text-3xl text-[#c13030] tracking-[0.3em] font-medium opacity-90 group-hover:opacity-100 group-hover:text-white transition-all duration-500" style={{ writingMode: 'vertical-rl' }}>
          {enterText}
        </span>
      </motion.button>
    </div>
  );
}
