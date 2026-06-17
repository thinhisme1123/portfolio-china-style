"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const languages = [
  { code: "vi", label: "VN | Tiếng Việt" },
  { code: "en", label: "EN | English" },
  { code: "zh", label: "CN | 中文" },
];

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const redirectedPathName = (locale: string) => {
    if (!pathname) return `/${locale}`;
    const segments = pathname.split("/");
    // We assume the first path segment is the locale (e.g. /vi, /en)
    if (segments.length >= 2) {
      segments[1] = locale;
    }
    return segments.join("/");
  };

  const scrollVariants: Variants = {
    hidden: { height: 0, opacity: 0, scaleY: 0, transformOrigin: "top" },
    visible: { 
      height: "auto", 
      opacity: 1,
      scaleY: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } // Custom easing for paper fan / scroll unrolling
    },
    exit: { 
      height: 0, 
      opacity: 0,
      scaleY: 0,
      transition: { duration: 0.3, ease: "easeInOut" }
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] border-[#D4AF37] bg-[#f0f5f2] hover:bg-[#e2ebe6] transition-all duration-300 shadow-sm focus:outline-none"
        aria-label="Change language"
      >
        <Globe size={18} className="text-[#1a5c41]" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={scrollVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-full right-0 mt-3 w-40 bg-[#F9F6F0] border border-[#D4AF37]/40 shadow-lg rounded-sm overflow-hidden z-50 flex flex-col origin-top"
          >
            {/* Decorative top border representing scroll roller */}
            <div className="h-[4px] w-full bg-[#D4AF37]/60 border-b border-[#D4AF37]/40" />
            
            <div className="py-2 px-1">
              {languages.map((lang) => {
                const isActive = pathname?.startsWith(`/${lang.code}`);
                return (
                  <Link
                    key={lang.code}
                    href={redirectedPathName(lang.code)}
                    onClick={() => setIsOpen(false)}
                    className={`block w-full text-left px-4 py-2 font-serif text-sm transition-all relative group overflow-hidden
                      ${isActive ? 'text-[var(--color-cinnabar)]' : 'text-stone-700 hover:text-[var(--color-cinnabar)]'}
                    `}
                  >
                    <span className="relative z-10">{lang.label}</span>
                    {/* Hover underline effect */}
                    <span className={`absolute bottom-1 left-4 h-[1px] bg-[var(--color-cinnabar)] transition-all duration-300
                      ${isActive ? 'w-[calc(100%-2rem)]' : 'w-0 group-hover:w-[calc(100%-2rem)]'}
                    `} />
                  </Link>
                );
              })}
            </div>

            {/* Decorative bottom border representing scroll roller */}
            <div className="h-[4px] w-full bg-[#D4AF37]/60 border-t border-[#D4AF37]/40" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
