"use client";

import { motion } from "framer-motion";
import { Cloud } from "lucide-react";
import { AboutData } from "@/config/portfolioData";

export default function AboutSection({ data }: { data: AboutData }) {
  return (
    <section id="about" className="relative flex min-h-screen w-full flex-col items-center justify-center py-24 px-4 overflow-hidden">
      {/* Scroll Container */}
      <motion.div
        className="relative flex w-full max-w-5xl flex-col bg-[#F2E5CE] shadow-2xl overflow-hidden rounded-sm border-y-2 border-[#D4AF37]/30"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{ transformOrigin: "center" }}
      >
        {/* Bamboo Poles (Scroll Ends) */}
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-[#6b4226] via-[#a87445] to-[#6b4226] shadow-[3px_0_8px_rgba(0,0,0,0.5)] z-20"></div>
        <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-[#6b4226] via-[#a87445] to-[#6b4226] shadow-[-3px_0_8px_rgba(0,0,0,0.5)] z-20"></div>

        {/* Scroll Content Wrapper */}
        <div className="px-8 py-12 lg:px-20 lg:py-16">
          <div className="flex flex-col lg:flex-row gap-16 z-10">
            {/* Left: Image with Cloud Motif */}
            <motion.div 
              className="relative flex-1 flex items-center justify-center"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 1 }}
            >
              <div className="relative w-full max-w-xs aspect-[3/4] border-[3px] border-[var(--color-imperial)] p-4 flex items-center justify-center bg-[var(--background)] shadow-lg">
                {/* Cloud Ornaments */}
                <Cloud className="absolute -top-6 -left-6 text-[var(--color-cinnabar)] w-12 h-12 drop-shadow-md" />
                <Cloud className="absolute -top-6 -right-6 text-[var(--color-cinnabar)] w-12 h-12 drop-shadow-md" />
                <Cloud className="absolute -bottom-6 -left-6 text-[var(--color-cinnabar)] w-12 h-12 drop-shadow-md" />
                <Cloud className="absolute -bottom-6 -right-6 text-[var(--color-cinnabar)] w-12 h-12 drop-shadow-md" />
                
                <div className="w-full h-full border border-dashed border-[var(--color-ink)]/30 flex items-center justify-center">
                  <span className="font-serif text-[var(--color-ink)]/50 tracking-widest uppercase text-sm">Chân Dung<br/>Khách Hàng</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Text Intro */}
            <motion.div 
              className="flex-1 flex flex-col justify-center text-left"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              <h2 className="font-serif text-4xl lg:text-5xl text-[var(--color-ink)] mb-8 font-bold border-b-2 border-[var(--color-cinnabar)] pb-4 inline-block self-start">
                {data.heading}
              </h2>
              <div className="font-sans text-lg leading-loose text-[var(--color-ink)]/80 space-y-6">
                {data.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom: Skills */}
          <div className="w-full pt-16 z-10">
            <motion.h3 
              className="font-serif text-2xl text-[var(--color-ink)] mb-10 text-center font-bold tracking-widest"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 1.5 }}
            >
              {data.skillsHeading}
            </motion.h3>
            <div className="flex flex-wrap justify-center gap-6">
              {data.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="relative cursor-pointer px-6 py-8 border-[2px] border-[#c0996b] bg-gradient-to-br from-[#E6CFAD] to-[#d6b789] shadow-[2px_2px_10px_rgba(0,0,0,0.1)] text-center flex flex-col items-center justify-center min-w-[140px] group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.5 + index * 0.1 }}
                  whileHover={{
                    rotate: 15,
                    scale: 1.05,
                    borderColor: "var(--color-cinnabar)",
                  }}
                  // Slight rotation variation by default to make them look like real scattered tiles
                  style={{ rotate: index % 2 === 0 ? -2 : 3 }}
                >
                  <span className="font-serif text-xl text-[var(--color-ink)] font-bold mb-2">
                    {skill.name}
                  </span>
                  <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-ink)]/60 font-medium">
                    {skill.subtitle}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
