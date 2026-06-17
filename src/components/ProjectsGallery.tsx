"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Image as ImageIcon } from "lucide-react";
import { ProjectsData } from "@/config/portfolioData";

export default function ProjectsGallery({ data }: { data: ProjectsData }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section id="projects" className="relative flex min-h-screen w-full flex-col items-center justify-center py-24 px-4 overflow-hidden z-10">
      <div className="text-center mb-10 lg:mb-16">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[var(--color-ink)] font-bold mb-4">
          {data.heading}
        </h2>
        <p className="font-sans text-base md:text-lg text-[var(--color-ink)]/70 uppercase tracking-widest">
          {data.subheading}
        </p>
      </div>

      {/* Folding Screen Container with Perspective */}
      <div className="w-full max-w-7xl mx-auto">
        <div 
          className="flex flex-row overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none lg:justify-center items-center w-full pb-8 lg:pb-0 gap-6 lg:gap-0 px-4 lg:px-0 scrollbar-hide"
          style={{ perspective: "1500px" }}
        >
          {data.items.map((project, index) => {
            // Calculate the default zigzag tilt (flat on mobile for carousel feel)
            const defaultRotateY = isMobile ? 0 : (index % 2 === 0 ? 25 : -25);
            const isHovered = hoveredIndex === index;
            const isAnotherHovered = hoveredIndex !== null && hoveredIndex !== index;

            return (
              <motion.div
                key={index}
                className="relative flex-none snap-center w-[85vw] md:w-[60vw] lg:w-1/4 h-[420px] lg:h-[550px] bg-[#F2E5CE] border-y-[12px] border-x-[8px] border-[#2C1A12] flex flex-col cursor-pointer overflow-hidden origin-center"
                initial={{ rotateY: defaultRotateY, opacity: 0, y: 50 }}
                whileInView={{ rotateY: defaultRotateY, opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                animate={{
                  rotateY: isHovered && !isMobile ? 0 : defaultRotateY,
                  scale: isHovered && !isMobile ? 1.05 : isAnotherHovered && !isMobile ? 0.95 : 1,
                  z: isHovered && !isMobile ? 50 : 0,
                  filter: isAnotherHovered && !isMobile ? "brightness(0.6) blur(2px)" : "brightness(1) blur(0px)",
                  opacity: 1
                }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                // Box shadow creates depth on the "wood" frames
                style={{
                  boxShadow: isMobile 
                    ? "0 10px 20px rgba(0,0,0,0.2)"
                    : isHovered 
                      ? "0 25px 50px -12px rgba(0, 0, 0, 0.5)" 
                      : index % 2 === 0 
                        ? "10px 10px 15px rgba(0,0,0,0.3)" 
                        : "-10px 10px 15px rgba(0,0,0,0.3)",
                }}
              >
              {/* Inner Decorative Border */}
              <div className="absolute inset-2 border border-dashed border-[#2C1A12]/30 pointer-events-none"></div>

              {/* Image Placeholder */}
              <div className="h-[45%] shrink-0 w-full bg-[var(--background)] border-b-[4px] border-[#2C1A12] flex items-center justify-center p-4">
                <div className="w-full h-full border border-[var(--color-imperial)]/50 flex items-center justify-center bg-black/5 relative overflow-hidden">
                  <ImageIcon size={48} className="text-[var(--color-ink)]/20" />
                  <span className="absolute bottom-2 right-2 text-xs font-serif text-[var(--color-ink)]/40 italic">Ảnh phác họa</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 flex flex-col bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')] relative overflow-hidden">
                <h3 className="font-serif text-xl lg:text-2xl text-[var(--color-ink)] font-bold mb-3 leading-snug">
                  {project.title}
                </h3>
                <div className="overflow-y-auto scrollbar-hide pb-8">
                  <p className="font-sans text-sm text-[var(--color-ink)]/80 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                {/* Red Stamp Decorative Element */}
                <div className="absolute bottom-4 right-4">
                  <div className="w-8 h-8 border-2 border-[var(--color-cinnabar)] text-[var(--color-cinnabar)] flex items-center justify-center font-serif text-xs font-bold rotate-[-5deg] opacity-80">
                    Ấn
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
        </div>
      </div>

      {/* View All Button */}
      <div className="mt-12 lg:mt-16 text-center z-20 relative">
        <a 
          href="#projects" 
          className="inline-block px-8 py-3 border border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--background)] transition-colors duration-300 font-sans tracking-widest uppercase text-sm"
        >
          {data.viewAllText}
        </a>
      </div>
    </section>
  );
}
