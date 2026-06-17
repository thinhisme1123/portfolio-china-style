"use client";

import { motion } from "framer-motion";
import { Mountain } from "lucide-react";
import { HeroData } from "@/config/portfolioData";

export default function HeroSection({ data }: { data: HeroData }) {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4">
      {/* Watermark */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-5 pointer-events-none">
        <Mountain size={800} strokeWidth={0.5} className="text-[var(--color-ink)]" />
      </div>

      <div className="z-10 flex flex-col items-center text-center">
        {/* Brush Stroke Effect for Name */}
        <div className="relative overflow-visible p-4">
          <motion.h1 
            className="font-serif text-6xl md:text-8xl lg:text-9xl text-[var(--color-ink)] tracking-widest font-bold uppercase"
            initial={{ clipPath: "inset(-20% 100% -20% -20%)" }}
            animate={{ clipPath: "inset(-20% -20% -20% -20%)" }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          >
            {data.name}
          </motion.h1>
        </div>

        <motion.p 
          className="mt-6 font-sans text-xl md:text-2xl text-[var(--color-ink)]/70 tracking-widest uppercase"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
        >
          {data.titles}
        </motion.p>

        <motion.button
          className="mt-16 group relative px-10 py-4 font-sans text-lg tracking-wider text-[var(--color-ink)] transition-colors duration-500 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
        >
          <span className="relative z-10 transition-colors duration-500 group-hover:text-[var(--background)]">
            {data.ctaText}
          </span>
          <div className="absolute inset-0 border border-[var(--color-imperial)] transition-all duration-500 group-hover:bg-[var(--color-cinnabar)] group-hover:border-[var(--color-cinnabar)] shadow-[0_0_0_0_var(--color-imperial)] group-hover:shadow-[0_0_15px_2px_var(--color-imperial)]"></div>
        </motion.button>
      </div>
    </section>
  );
}
