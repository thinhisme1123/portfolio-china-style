"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function BackgroundEffects() {
  const [mounted, setMounted] = useState(false);
  const [blossomCount, setBlossomCount] = useState(0); // initially 0 to avoid hydration mismatch

  useEffect(() => {
    setMounted(true);
    
    // Set initial count based on screen size
    const updateCount = () => {
      setBlossomCount(window.innerWidth < 768 ? 5 : 15);
    };
    
    updateCount();
    window.addEventListener("resize", updateCount);
    
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {[...Array(blossomCount)].map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 20;
        const duration = Math.random() * 20 + 20; // 20s to 40s - extremely slow
        const size = Math.random() * 10 + 10; // 10px to 20px

        return (
          <motion.div
            key={i}
            className="absolute bg-[var(--color-cinnabar)] opacity-30 shadow-sm"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: -20,
              // Making it slightly resemble a petal
              borderTopRightRadius: "50%",
              borderBottomLeftRadius: "50%",
              borderTopLeftRadius: "10%",
              borderBottomRightRadius: "10%",
            }}
            animate={{
              y: ["0vh", "110vh"],
              x: ["0vw", `${Math.random() * 20 - 10}vw`],
              rotate: [0, 360],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}
