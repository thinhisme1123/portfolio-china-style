"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ContactData } from "@/config/portfolioData";

export default function ContactSection({ data }: { data: ContactData }) {
  const [status, setStatus] = useState<"idle" | "stamping" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("stamping");
    
    // Simulate API call and stamping delay
    setTimeout(() => {
      setStatus("success");
    }, 1800); // Wait 1.8s for the stamp animation to finish and settle
  };

  return (
    <section id="contact" className="relative flex min-h-[80vh] w-full flex-col items-center justify-center py-24 px-4 overflow-hidden z-10">
      <div className="w-full max-w-2xl relative">
        <h2 className="font-serif text-4xl lg:text-5xl text-[var(--color-ink)] font-bold mb-16 text-center">
          {data.heading}
        </h2>

        <AnimatePresence mode="wait">
          {(status === "idle" || status === "stamping") && (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="flex flex-col gap-12 w-full px-4 lg:px-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: status === "stamping" ? 0.3 : 1, 
                filter: status === "stamping" ? "blur(4px)" : "blur(0px)",
                y: 0 
              }}
              exit={{ opacity: 0, transition: { duration: 0.5 } }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-col">
                <input 
                  type="text" 
                  placeholder="Danh xưng (Tên)" 
                  required
                  disabled={status === "stamping"}
                  className="bg-transparent border-b-2 border-[var(--color-ink)]/50 py-3 font-sans text-lg text-[var(--color-ink)] placeholder-[var(--color-ink)]/40 outline-none focus:border-[var(--color-cinnabar)] transition-colors disabled:cursor-not-allowed"
                />
              </div>
              <div className="flex flex-col">
                <input 
                  type="email" 
                  placeholder="Thư tín (Email)" 
                  required
                  disabled={status === "stamping"}
                  className="bg-transparent border-b-2 border-[var(--color-ink)]/50 py-3 font-sans text-lg text-[var(--color-ink)] placeholder-[var(--color-ink)]/40 outline-none focus:border-[var(--color-cinnabar)] transition-colors disabled:cursor-not-allowed"
                />
              </div>
              <div className="flex flex-col">
                <textarea 
                  placeholder="Lời nhắn nhủ..." 
                  required
                  rows={4}
                  disabled={status === "stamping"}
                  className="bg-transparent border-b-2 border-[var(--color-ink)]/50 py-3 font-sans text-lg text-[var(--color-ink)] placeholder-[var(--color-ink)]/40 outline-none focus:border-[var(--color-cinnabar)] transition-colors resize-none disabled:cursor-not-allowed"
                />
              </div>

              {/* Submit Button as Chinese Seal */}
              <div className="flex justify-center mt-4">
                <button 
                  type="submit"
                  disabled={status === "stamping"}
                  className="group relative w-24 h-24 border-[4px] border-[var(--color-cinnabar)] text-[var(--color-cinnabar)] flex flex-col items-center justify-center transition-all duration-300 hover:bg-[var(--color-cinnabar)] hover:text-[var(--background)] rounded-sm disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--color-cinnabar)]"
                >
                  <span className="font-serif text-4xl font-bold leading-none mb-1">{data.sealText}</span>
                  <span className="font-serif text-sm font-bold tracking-widest">{data.sealSubText}</span>
                  
                  {/* Decorative corner cutouts for seal look */}
                  <div className="absolute top-0 left-0 w-2 h-2 bg-[var(--background)] border-b-[4px] border-r-[4px] border-[var(--color-cinnabar)] group-hover:bg-[var(--color-cinnabar)] group-hover:border-[var(--background)] transition-colors"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 bg-[var(--background)] border-b-[4px] border-l-[4px] border-[var(--color-cinnabar)] group-hover:bg-[var(--color-cinnabar)] group-hover:border-[var(--background)] transition-colors"></div>
                  <div className="absolute bottom-0 left-0 w-2 h-2 bg-[var(--background)] border-t-[4px] border-r-[4px] border-[var(--color-cinnabar)] group-hover:bg-[var(--color-cinnabar)] group-hover:border-[var(--background)] transition-colors"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-[var(--background)] border-t-[4px] border-l-[4px] border-[var(--color-cinnabar)] group-hover:bg-[var(--color-cinnabar)] group-hover:border-[var(--background)] transition-colors"></div>
                </button>
              </div>
            </motion.form>
          )}

          {status === "success" && (
            <motion.div
              key="success"
              className="flex flex-col items-center justify-center py-10 text-center z-10 relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-32 h-32 border-[6px] border-[var(--color-cinnabar)] text-[var(--color-cinnabar)] flex flex-col items-center justify-center rounded-sm mb-10 rotate-[-8deg] opacity-90 relative">
                <span className="font-serif text-5xl font-bold leading-none mb-2">{data.sealText}</span>
                <span className="font-serif text-sm font-bold tracking-widest border-t-[3px] border-[var(--color-cinnabar)] pt-1 mt-1 w-3/4 text-center">ĐÃ LƯU</span>
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')] pointer-events-none mix-blend-multiply"></div>
              </div>
              <h3 className="font-serif text-3xl text-[var(--color-ink)] mb-4">{data.successHeading}</h3>
              <p className="font-sans text-[var(--color-ink)]/70 text-lg max-w-md mx-auto">
                {data.successMessage}
              </p>
              <button 
                onClick={() => setStatus("idle")}
                className="mt-12 font-sans text-sm uppercase tracking-widest text-[var(--color-imperial)] border-b border-[var(--color-imperial)] pb-1 hover:text-[var(--color-cinnabar)] hover:border-[var(--color-cinnabar)] transition-colors"
              >
                Viết thêm phong thư khác
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Stamping Animation Overlay */}
        <AnimatePresence>
          {status === "stamping" && (
             <motion.div 
               key="stamp-overlay"
               className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
               initial={{ opacity: 1 }}
               exit={{ opacity: 0, scale: 1.2, filter: "blur(5px)" }}
               transition={{ duration: 0.5 }}
             >
               <motion.div
                 className="w-56 h-56 border-[10px] border-[var(--color-cinnabar)] text-[var(--color-cinnabar)] flex flex-col items-center justify-center rounded-md opacity-95 relative overflow-hidden bg-[#F9F6F0]/10 backdrop-blur-sm"
                 initial={{ scale: 8, opacity: 0, rotate: 15 }}
                 animate={{ scale: 1, opacity: 1, rotate: -8 }}
                 transition={{ 
                   type: "spring", 
                   stiffness: 150, 
                   damping: 10,
                   mass: 2
                 }}
                 style={{ 
                   boxShadow: "0 0 50px rgba(201, 55, 44, 0.4), inset 0 0 20px rgba(201, 55, 44, 0.2)",
                 }}
               >
                 <span className="font-serif text-7xl font-bold leading-none mb-4">{data.sealText}</span>
                 <span className="font-serif text-2xl font-bold tracking-[0.2em] border-t-4 border-[var(--color-cinnabar)] pt-3 mt-1 w-3/4 text-center">ĐÃ NHẬN</span>
                 
                 {/* Visual texture overlay for the stamp */}
                 <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stucco.png')] mix-blend-multiply"></div>
               </motion.div>
             </motion.div>
           )}
        </AnimatePresence>
      </div>
    </section>
  );
}
