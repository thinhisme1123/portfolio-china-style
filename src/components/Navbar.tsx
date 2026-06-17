"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import type { PortfolioData } from "@/config/portfolioData";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Navbar({ data, currentLang }: { data: PortfolioData; currentLang: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F9F6F0]/70 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-serif text-2xl font-bold text-[var(--color-ink)] flex items-center gap-2">
          <div className="w-8 h-8 bg-[var(--color-cinnabar)] text-[var(--background)] flex items-center justify-center rounded-sm text-sm">
            印
          </div>
          {data.hero.name}
        </div>

        <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-8">
            {data.navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className="font-sans text-sm tracking-widest uppercase text-[var(--color-ink)]/80 hover:text-[var(--color-cinnabar)] transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-1/2 w-0 h-[2px] bg-[var(--color-cinnabar)] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
        </div>
      </div>

      {/* Scroll Progress Bar (Brush Stroke) */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[3px] bg-[var(--color-cinnabar)] origin-left"
        style={{ scaleX }}
        // Optional mask for brush texture
        // style={{ scaleX, maskImage: "url('https://www.transparenttextures.com/patterns/stucco.png')", WebkitMaskImage: "url('https://www.transparenttextures.com/patterns/stucco.png')" }}
      />
    </nav>
  );
}
